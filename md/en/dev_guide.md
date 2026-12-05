<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# UrqW Game Development Guide

*(This material is part of the [documentation for UrqW version 2.0](index.md). There are [versions of the documentation in other languages](../index.md) that may be more complete and up-to-date.)*

**Attention! This material is under development.**

[[toc]]

## Tutorials

## URQL Reference

### Data types

### Variables

### Operators

### Conditional Statements

### Keyword Reference

### System Variables Reference

### System Constructs Reference

### Function Reference

| Function | Description |
| --- | --- |
| [Abs](#abs) | Calculates the absolute value of a number. |
| [ArrayAdd](#arrayadd) | Adds the element or elements to the array. |
| [ArrayCopy](#arraycopy) | Creates a completely independent copy of the array. |
| [ArrayCreate](#arraycreate) | Creates an array of the specified length or based on JSON. |
| [ArrayDel](#arraydel) | Deletes the element or elements from the array. |
| [ArrayGet](#arrayget) | Returns the element from the array. |
| [ArrayLen](#arraylen) | Returns the number of elements in the array. |
| [ArraySet](#arrayset) | Sets the value of the element in the array. |
| [ArrayShuffle](#arrayshuffle) | Shuffles an array using the Fisher-Yates algorithm. |
| [Boolean](#boolean) | Returns the boolean representation of a value. |
| [Ceil](#ceil) | Returns a number rounded up to the next integer. |
| [Date](#date) | Returns a timestamp of the current or specified time. |
| [DateObject](#dateobject) | Returns an object with date information. |
| [Exp](#exp) | Calculates e to the power of a number. |
| [FileContent](#filecontent) | Returns the text content of a file from a game package. |
| [FileExists](#fileexists) | Checks if a file exists in a game package. |
| [FileURL](#fileurl) | Returns the relative URL of a file from a game package. |
| [Floor](#floor) | Returns a number rounded down to the closest integer. |
| [FunctionCall](#functioncall) | Calls a function with arguments. |
| [FunctionExists](#functionexists) | Checks if a function exists (is defined). |
| [Int](#int) | Returns the integer part of a number by removing any fractional digits. |
| [IsArray](#isarray) | Checks whether a value has the reference type array. |
| [IsBoolean](#isboolean) | Checks whether a value has the primitive type boolean. |
| [IsFinite](#isfinite) | Checks whether the value is a finite number. |
| [IsInteger](#isinteger) | Checks whether a value is an integer. |
| [IsNaN](#isnan) | Checks whether a value is NaN. |
| [IsNumber](#isnumber) | Checks whether a value has the primitive type number. |
| [IsObject](#isobject) | Checks whether a value has the reference type object. |
| [IsString](#isstring) | Checks whether a value has the primitive type string. |
| [JavaScript](#javascript) | Executes JavaScript code. |
| [Log](#log) | Calculates the natural logarithm of a number. |
| [Log10](#log10) | Calculates the common (decimal) logarithm of a number. |
| [Log2](#log2) | Calculates the binary logarithm of a number. |
| [Max](#max) | Returns the largest of the passed numbers. |
| [Min](#min) | Returns the smallest of the passed numbers. |
| [Number](#number) | Returns the number representation of a value. |
| [ObjectCopy](#objectcopy) | Creates a completely independent copy of the object. |
| [ObjectCreate](#objectcreate) | Creates an object: either empty or based on JSON. |
| [ObjectDel](#objectdel) | Deletes a property (key-value pair) from the object. |
| [ObjectEntries](#objectentries) | Returns an array of object properties (key-value pairs). |
| [ObjectGet](#objectget) | Returns a value of the property (key) from the object. |
| [ObjectKeys](#objectkeys) | Returns an array of object property names (keys). |
| [ObjectSet](#objectset) | Sets the value of the property (key) in the object. |
| [ObjectValues](#objectvalues) | Returns an array of object property values. |
| [Pow](#pow) | Calculates a number to a power. |
| [Round](#round) | Returns a number rounded to the specified number of decimal places. |
| [Sqrt](#sqrt) | Calculates the square-root of a number. |
| [String](#string) | Returns the string representation of a value. |
| [StringLeft](#stringleft) | Returns a number of characters from the left-hand side of the string. |
| [StringLen](#stringlen) | Returns a number of characters in the string. |
| [StringLocaleLower](#stringlocalelower) | Converts the string to lowercase using locale-specific rules. |
| [StringLocaleUpper](#stringlocaleupper) | Converts the string to uppercase using locale-specific rules. |
| [StringLower](#stringlower) | Converts the string to lowercase. |
| [StringMid](#stringmid) | Extracts a number of characters from the string. |
| [StringRight](#stringright) | Returns a number of characters from the right-hand side of the string. |
| [StringSplit](#stringsplit) | Splits up the string into substrings depending on the given delimiter. |
| [StringTrim](#stringtrim) | Trims whitespace characters or a number of characters from the beginning and end of the string. |
| [StringTrimLeft](#stringtrimleft) | Trims either whitespace characters or a number of characters from the left hand side of the string. |
| [StringTrimRight](#stringtrimright) | Trims either whitespace characters or a number of characters from the right hand side of the string. |
| [StringUpper](#stringupper) | Converts the string to uppercase. |
| [TypeOf](#typeof) | Returns the type of a value. |
| [UIHide](#uihide) | Hides and shows the player's UI controls. |
| [VarExists](#varexists) | Checks if a variable exists (is defined). |

#### Abs

#### ArrayAdd

#### ArrayCopy

#### ArrayCreate

#### ArrayDel

#### ArrayGet

#### ArrayLen

#### ArraySet

#### ArrayShuffle

#### Boolean

#### Ceil

#### Date

#### DateObject

#### Exp

#### FileContent

#### FileExists

#### FileURL

#### Floor

#### FunctionCall

Calls a function with arguments.

```
FunctionCall ( "function" [, param_1 [, param_2 [, param_N]]] )
```

##### Parameters

| Parameter | Description |
| --- | --- |
| function | The name of function to call as a string. |
| param | Arguments to be passed to the function being invoked. See Remarks below. |

##### Return Value

* Success: The return value of the called function. Both the error variable and the error_desc variable may contain values if the called function set them.
* Failure: The value of the error and error_desc variables is set and program execution stops.

##### Remarks

Arguments must be passed to functions individually. See example for a demonstration.

##### Example

```
s_function = "Max"
n_max_number = FunctionCall(s_function, 1, 2, 3)
```

#### FunctionExists

Checks if a function exists (is defined).

```
FunctionExists ( "function" )
```

##### Parameters

| Parameter | Description |
| --- | --- |
| function | The name of function to check as a string. |

##### Return Value

Returns true if the function is defined; otherwise, false.

##### Example

```
s_function = "PluginFunction"
if FunctionExists(s_function) then result = PluginFunction(123) else result = false
```

#### Int

#### IsArray

#### IsBoolean

#### IsFinite

#### IsInteger

#### IsNaN

#### IsNumber

#### IsObject

#### IsString

#### JavaScript

#### Log

#### Log10

#### Log2

#### Max

#### Min

#### Number

#### ObjectCopy

#### ObjectCreate

#### ObjectDel

#### ObjectEntries

#### ObjectGet

#### ObjectKeys

#### ObjectSet

#### ObjectValues

#### Pow

#### Round

#### Sqrt

#### String

#### StringLeft

#### StringLen

#### StringLocaleLower

#### StringLocaleUpper

#### StringLower

#### StringMid

#### StringRight

#### StringSplit

#### StringTrim

#### StringTrimLeft

#### StringTrimRight

#### StringUpper

#### TypeOf

#### UIHide

#### VarExists

## Copyright and License

Copyright © 2026 Nikita Tseykovets

The document is available under the [Creative Commons Attribution-ShareAlike 4.0 International](../../LICENSE-CC.txt) (CC BY-SA 4.0) license.
