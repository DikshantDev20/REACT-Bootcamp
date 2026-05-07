# All Color formats

## 1. Hex (Hexadecimal):

Structure = #RRGGBB
R -> RED 
G -> GREEN
B -> BLUE
Range : 
(0 - 9)
(a - f)
00 to ff 
0 to 255 in decimal
For Example :

rgb(251, 84, 43)
color : #fb542b;
fb -> 251 (red)
54 -> 84 (green)
2b -> 43 (Blue)

## 2. RGB

rgb(0,0,0) -> black
rgb(255,255,255) -> white

rgba 
a for alpha which is opacity 
rgba(251,84,43,0.5)

## 3. HSL ( Hue , Saturation, Lightness)

structure :
hsl(H, S% , L%)

H = Hue (color type)
measured in degree [0 - 360] like color wheel

0 -> red
60 -> Yellow 
120 -> Green
180 -> Cyan
240 -> Blue
300 -> Pink 
360 -> red

Hue = 12 degree 
12 degree is very closed to red -> redish-orange 

## Hue Decide the actual color family

---

S = Saturation (color intensity)

Range 0% to 100% 

0% -> grey (no color)
100 % -> Pure , strong color 

for example : 
83% = That means very strong color , not washed out

## Saturation controls how colorful vs null color is.

---

L = Lightness (only in HSL)

Range: 0% to 100% 

0% -> Black
50% -> Normal Color 
100 -> White 

## if lightness increase -> color becomes ligher

## if descreases -> becomes darker

For example:
hsl(12, 83%, 40%) - darker
hsl(12, 83%, 70%) - lighter

## 3. HSV (Hue , Saturation, Value)

hsl(H, S%, V%) 

very similar to hsl ,but different logic

instead of lightness, it uses;

V = Value (Brightness)
Range :
0% -> Black
100 -> Full Brightness

For example :
98% This is very Bright 

# Difference between HSL & HSV

HSL -> controls lightness evenly 
HSV -> controls brightness intensity 

