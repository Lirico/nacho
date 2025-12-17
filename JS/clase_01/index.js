


/****** TIPOS DE DATOS ******/
/* 
    PRIMITIVOS:
        - string (cadenas de textos)
        - number (numeros en general)
        - boolean (true, false) -> Numeros binarios -> 1 y 0
        - infinity / - infinty

        Valores vacios
        - null -> Representa una inexistencia de valor puesta a drede.
        - undefined -> Representa una inexistencia de valor por DEFECTO
        - NaN -> Not a Number

        Extras:
        - BigInt (2015)
        - Symbol

    Un tipo de dato primitivo es aquel al que podemos acceder directamente a 
    su valor.

    COMPUESTOS:
        - object
        - array
        - class
        - function

    En un tipo de dato compuesto para acceder a un valor necesitamos acceder
    por referencia.
*/


/* 
    OPERADORES 

    Aritmeticos -> Siempre van a devolver un valor ¡number!
        -> + (suma)
        -> - (resta)
        -> * (multiplicacion)
        -> / (divisiom)
        -> ** (potencia)
        -> % (modulo) -> Nos provee el resto de una division
        -> ++ (incrementadores)
        -> -- (decrementadores)

    Comparativos -> Siempre van a devolver un valor ¡boolean!
        -> >
        -> <
        -> >=
        -> <=
        -> == (igualdad abstracta)
        -> === (igualdad estrica)
        -> != (desigualdad abstracta)
        -> !== (desigualdad estricta)

    Logicos -> Siempre van a devolver un valor ¡boolean! (ojo, este tiene trampita)
        -> && (and/y) 
        -> || (or/o)
        -> ! (negacion)
*/


/******* COERCION DE TIPOS DE DATOS *******/
/* 
    Es un mecanismo por el cual JS obliga a un tipo de dato a convertirse
    a otro para poder resolver una operacion.
*/

// Cuando una cadena entra en una suma, deja de ser una suma para pasar
// a convertirse en una CONCATENACION.


/* 
    6 / "3" =
    "2" * "3" =
    4 + 5 + "px" =
    "$" + 4 + 5 =
    "4" - 2 =
    "4px" - 2 =
    7 / 0 =
    3>2>1 =
    12 + ""  =  
    "15" * 2  = 
    "15" - "11" =
    undefined + 6 = 
    "Hello" + null = 
    null + 25 =    
    true + true =
    false + 10 =
    5 && 2 =
    2 && 5 =
    5 || 0 =
    0 || 5 =
    true && false =
    false || !false =
    !2 =
*/