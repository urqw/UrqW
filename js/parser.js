/**
 * Copyright (C) 2015, 2017, 2018 Akela <akela88@bk.ru>
 * Copyright (C) 2025, 2026 Nikita Tseykovets <tseikovets@rambler.ru>
 * This file is part of UrqW.
 * SPDX-License-Identifier: GPL-2.0-or-later
 */

/**
 * @constructor
 */
function Parser() {

}

/**
 *
 * @param line
 */
Parser.prototype.parse = function(line) {
    line = line.replace(/^\s+/, '');
    // View list of known operators
    var expl = line.split(' ');
    var operand = expl[0].toLowerCase().trim();
    var command = expl.slice(1).join(' ');

    if (operand == 'if') {
        // Find the matching 'then' and 'else' considering nesting
        var ifResult = this.parseIfStatement(line);
        if (ifResult) {
            var conditionResult = Expression(this.openTags(ifResult.condition));
            if (toBoolean(conditionResult)) {
                this.parse(ifResult.thenBranch);
            } else if (ifResult.elseBranch) {
                this.parse(ifResult.elseBranch);
            }
        }
        return;
    } else if (operand == 'btn') {
        var xbtn = command.split(',');

        if (xbtn.length > 1) {
            var desc = this.prepareLine(xbtn.slice(1).join(',').trim());
            var com = xbtn[0].trim();

            if (com.indexOf('&') == -1) {
                com = this.openTags(com);
            }

            return GlobalPlayer.btn(com, desc);
        }
    }

    //todo
    line = this.prepareLine(line);

    // Handling compound assignment operators
    var re = /^(\S+)\s*([+\-*/]=)\s*(.*)$/;
    var match = line.match(re);
    if (match) {
        var variable = match[1];
        var operator = match[2];
        var expr = match[3];
        var currentValue = Game.getVar(variable);
        var rightValue = Expression(expr);
        var newValue;
        switch (operator) {
            case '+=':
                newValue = currentValue + rightValue;
                break;
            case '-=':
                newValue = currentValue - rightValue;
                break;
            case '*=':
                newValue = currentValue * rightValue;
                break;
            case '/=':
                newValue = currentValue / rightValue;
                break;
            default:
                return; // Unknown operator
        }
        GlobalPlayer.setVar(variable, newValue);
        return;
    }

    // Other operators
    expl = line.split(' ');
    operand = expl[0].toLowerCase().trim();
    command = expl.slice(1).join(' ');

    if (operand[0] == ':') return;

    switch (operand) {
        case 'save': return Game.save('fast');
        case 'image':
            // An operator or an assignment of a value to a variable of the same name
            if (command.trim().startsWith('=')) {
                // Assigning a value to a variable
                GlobalPlayer.setVar(operand, Expression(command.slice(command.indexOf('=') + 1)));
                return;
            } else {
                // Operator execution
                return GlobalPlayer.image(command);
            }
        case 'music':
            // An operator or an assignment of a value to a variable of the same name
            if (command.trim().startsWith('=')) {
                // Assigning a value to a variable
                GlobalPlayer.setVar(operand, Expression(command.slice(command.indexOf('=') + 1)));
                return;
            } else {
                // Operator execution
                return GlobalPlayer.playMusic(command.toString().trim(), false);
            }
        case 'play':
            resetAudio(gameSound);
            var filePath = normalizeInternalPath(command);
            var fileURL = getGameFileURL(filePath);
            gameSound.src = fileURL;
            gameSound.srcUrqW = filePath;
            gameSound.play();
            break;
        case 'clsb': return GlobalPlayer.clsb();
        case 'clsl': return GlobalPlayer.clsl();
        case 'clst': return GlobalPlayer.clst();
        case 'cls': return GlobalPlayer.cls();
        case 'forget_procs': return GlobalPlayer.forgetProcs();
        case 'proc': return GlobalPlayer.proc(command.toString().trim());
        case 'end': return GlobalPlayer.end();
        case 'anykey': return GlobalPlayer.anykey(command.toString().trim());
        case 'pause': return GlobalPlayer.pause(parseInt(command));
        case 'input': return GlobalPlayer.input(command.toString().trim());
        case 'quit': return GlobalPlayer.quit();
        case 'invkill': return GlobalPlayer.invkill(command.toString().trim().length > 0 ? command.toString().trim() : null);
        case 'varkill': return GlobalPlayer.varkill(command.toString().trim().length > 0 ? command.toString().trim() : null);
        case 'perkill': return GlobalPlayer.varkill();
        case 'inv-':
            var item = command.split(',');
            var quantity = 1;
            if (item.length > 1) {
                quantity = parseInt(item[0]);
                item = item[1];
            }

            return GlobalPlayer.invRemove(item.toString().trim(), quantity);
        case 'inv+':
            item = command.split(',');
            quantity = 1;
            if (item.length > 1) {
                quantity = parseInt(item[0]);
                item = item[1];
            }

            return GlobalPlayer.invAdd(item.toString().trim(), quantity);
        case 'goto': return GlobalPlayer.goto(command.toString().trim(), 'goto');
        case 'p':
        case 'print':  return GlobalPlayer.print(this.openLinks(command), false);
        case 'pln':
        case 'println': return GlobalPlayer.print(this.openLinks(command), true);
        case 'btn':
            var btn = command.split(',');

            return GlobalPlayer.btn(btn[0].trim(), btn.slice(1).join(',').trim());
        // Rudiments of "Next"
        case 'tokens':
            var reg;

            if (Game.getVar('tokens_delim') == 'char') {
                reg = '';
            } else {
                reg = new RegExp('[' + (Game.getVar('tokens_delim')).replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&") + ']', 'gi');
            }

            var str = (Expression(command.trim())).split(reg);

            GlobalPlayer.setVar('tokens_num', str.length);

            for (var i = 0; i < str.length; i++) {
                GlobalPlayer.setVar('token' + (i + 1), str[i]);
            }

            break;
        case 'instr':
            line = command;

            var instrName, instrVal;
            if (line.indexOf('=') > 0) {
                instrName = line.substring(0, line.indexOf('=')).trim();
                instrVal = Expression('\'' + line.substr(line.indexOf('=') + 1) + '\'');
                if (!toBoolean(Game.getVar('instr_leave_spc'))) {
                    instrVal = instrVal.trim();
                }
            } else {
                instrName = line.trim();
                instrVal = '';
            }
            GlobalPlayer.setVar(instrName, instrVal);

            // no break here
            break;

        // If nothing helped ^w^w^w is not operator
        default:
            //  Is this an function call?
            if (Game.getVar('urq_mode') == 'urqw' && /^\S+\s*\(.*\)$/.test(line.trim())) {
                Expression(line);
            }
            //  Is this an assignment statement?
            else if (line.indexOf('=') > 0) {
                GlobalPlayer.setVar(line.substring(0, line.indexOf('=')).trim(), Expression(line.substr(line.indexOf('=') + 1)));
            } else {
                console.log('Unknown operand: ' + operand + ' ignored (line: ' + line + ')');
            }
    }

};

/**
 * Parse nested if statement
 * @param {string} line - full if statement line
 * @returns {{condition: string, thenBranch: string, elseBranch: string|null}|null}
 */
Parser.prototype.parseIfStatement = function(line) {
    // Remove leading 'if '
    var rest = line.substring(3).trim();

    // Find the condition (up to first 'then' at same nesting level)
    var depth = 0;
    var i = 0;
    var thenPos = -1;

    while (i < rest.length) {
        if (rest.substr(i, 3) === 'if ') {
            depth++;
            i += 3;
        } else if (rest.substr(i, 5) === ' then') {
            if (depth === 0) {
                thenPos = i;
                break;
            } else {
                depth--;
                i += 5;
            }
        } else {
            i++;
        }
    }

    if (thenPos === -1) {
        console.log('Malformed if statement: ' + line);
        return null;
    }

    var condition = rest.substring(0, thenPos).trim();
    var afterThen = rest.substring(thenPos + 5).trim();

    // Find the matching 'else' considering nesting
    var elsePos = -1;
    var elseDepth = 0;
    i = 0;

    while (i < afterThen.length) {
        if (afterThen.substr(i, 3) === 'if ') {
            elseDepth++;
            i += 3;
        } else if (afterThen.substr(i, 5) === ' else') {
            if (elseDepth === 0) {
                elsePos = i;
                break;
            } else {
                elseDepth--;
                i += 5;
            }
        } else {
            i++;
        }
    }

    if (elsePos !== -1) {
        return {
            condition: condition,
            thenBranch: afterThen.substring(0, elsePos).trim(),
            elseBranch: afterThen.substring(elsePos + 5).trim()
        };
    } else {
        return {
            condition: condition,
            thenBranch: afterThen,
            elseBranch: null
        };
    }
};

/**
 * Split by &
 *
 * @param line
 *
 * @returns {String}
 */
Parser.prototype.prepareLine = function (line) {
    var pos = line.replace(/\[\[.+?\]\]/g, function(exp) {
        return exp.replace(/\&/g, ' ');
    }).indexOf('&');

    if (pos != -1) {
        GlobalPlayer.flowAdd(line.substring(pos + 1));
        line = line.substring(0, pos).replace(/^\s+/, '');
    }

    return this.openTags(line);
};

/**
 * Expand #$, #%$
 *
 * @param {String} line
 *
 * @returns {String}
 */
Parser.prototype.openTags = function (line) {
    line = line.replace(/\#\/\$/g, '<br>');
    line = line.replace(/\#\%\/\$/g, '<br>');
    line = line.replace(/\#\$/g, ' ');
    line = line.replace(/\#\%\$/g, ' ');

    // ##$
    line = line.replace(/\#\#[^\#]+?\$/g, function(exp) {
        return '&#' + exp.substr(2, (exp.length - 3)) + ';';
    });

    while (line.search(/\#[^\#]+?\$/) != -1) {
        line = line.replace(/\#[^\#]+?\$/, function(exp) {
            // Rudiment for compatibility
            if (exp[1] == '%') {
                exp = exp.substr(2, (exp.length - 3));
            } else {
                exp = exp.substr(1, (exp.length - 2));
            }
            var result = Expression(exp);

            return isFloat(result) ? result.toFixed(2) : result;
        });
    }

    return line;
};

/**
 * @param {String} line
 *
 * @returns {String}
 */
Parser.prototype.openLinks = function(line) {
    while (line.search(/\[\[.+?\]\]/) != -1) {
        line = line.replace(/\[\[.+?\]\]/, function(exp) {
            var text;
            var command;
            exp = exp.substr(2, (exp.length - 4));

            if (!htmlSupport) {
                text = exp.split('|')[0].trim();
                return text;
            }

if (exp.indexOf('|') > 0) {
                var exptmp = exp.split('|');
                command = exptmp[1].trim();
                text = exptmp[0].trim();

                // Link with drop-down menu
                if ((exp.match(/\|/g) || []).length > 1) {
                    var command2 = exptmp[2].split(',');

                    var links = [];
                    var action = '';
                    var label;
                    for (var i = 0; i < command2.length; i++) {
                        label = command + command2[i].trim();
                        if (toBoolean(Game.getVar('hide_' + label))) {
                            continue;
                        }
                        if (Game.getLabel(label)) {
                            action = label;
                        } else {
                            action = '';
                            // The label was not found, so there is no such action.
                            // You can execute something here, for example:
                            // action = `pln You cannot ${command2[i].trim()} ${command}!`;
                        }

                        var displayName = Game.getVar('display_' + label);
                        var actionDisplayName;
                        if (displayName) {
                            actionDisplayName = displayName;
                        } else {
                            actionDisplayName = command2[i].replace(/_/g, ' ').trim();
                        }

                        var actionNum = GlobalPlayer.link(action);
                        links.push(`<li><a data-action="${actionNum}" class="button" href="#">${actionDisplayName}</a></li>`);
                    }

                    if (links.length == 0) {
                        return text;
                    } else {
                        return '<span class="dropdown dropdownmenulinks">' +
                            '<a href="#" class="dropdown dropdown-toggle" type="button" id="dropdownMenu' + actionNum + '" data-toggle="dropdown">' +
                            text +
                            '</a>' +
                            '<ul class="dropdown-menu">' +
                            links.join('') +
                            '</ul>' +
                            '</span>';
                    }
                }
            } else {
                command = exp.trim();
                text = exp;
            }

            return GlobalPlayer.Client.convertToLink(text, GlobalPlayer.link(command));
        });
    }

    return line;
};