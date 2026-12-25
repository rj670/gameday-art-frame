/* New Year's Eve on Christmas on Main Street (Rj, Dec 25 2026: "New Year's Eve").
   Everything runs from the shared clock in Eastern time, so every TV is in step. TV view only. Any other day this file does nothing.
   Dec 31, 6 PM: a lit gold ball sits on the theater tower, the marquee trades the film title for "NEW YEAR'S EVE" now and then, and the
     top line counts down to midnight.
   11 PM: the street walks through all 11 decades in order, about five minutes each, with the minutes and seconds on every marquee
     (Rj, Dec 25: "It needs to be on all decades"). It reaches the 2000s at 11:53:40 and stays there through midnight.
   11:55 PM: the view tilts up to the sky and the ball climbs its pole.
   11:59 PM: the ball drops for one minute with big gold numbers beside it.
   Midnight: fireworks behind the rooftops for 10 minutes, confetti, the new year in the sky and Auld Lang Syne, while the street rewinds
     from the 2000s to the 1900s, just under a minute each. At 12:10 the view comes back down to a street littered with confetti, and at
     12:11 the usual decade schedule takes over again. All gone at 2 AM.
   Test on a computer: add #nye=90 to the address to start 90 seconds before midnight (#nye=-30 is 30 seconds after), with &year=1920 to pick a
     decade. #nye=off turns the show off.
   The pictures are drawn on canvases on purpose: the TV browser darkens light CSS colors but leaves pictures alone. */
(function(){
'use strict';
if(typeof domMode==='undefined'||!domMode||typeof ERAS==='undefined')return;
var ERA={
1905:{s:"##############%%&'()++++++,-...--..//0235;<<>??@AAA@?=;545;<?BDTTSRONNNNNNOOOOOOOOOONNNNOPVVVWWWMCBBBBCVQPOPPQWWWWWWWWWWXWWWXcddddcdcNNLKJJJJKKiiiihhhiijibbSMIHLSV`^[YXXXXWWVTSQQQKIGFFEDDCCB;:4339;CCDEEFGHILQQRTUVWXYYYXYZ]_TMIHLTVcchgfdca__`_UTSSST`````[YWWWXYaaa`^]]]]^_`beeKIHGGFGHHHQPLOPPQPPPPPPPPPPPOOONQPPCA@@@ABLKJIHDCBBBDDCBA?>=<;988753320'%###########,+)'%#############%%%&&&&&&&&'&'''''&''''((('''))(('&&&%%%&",c:[26, 54, 114],x:774,y:32},
1915:{s:"################%%&()*****+,+++++,-./0125;<<=>??@AAAA@=<;;<>?@DSRRONNONNOOOOONOOOOOOOOOPPQWWWWWOBAAAABWQPPOOPQXXXXXXXXXXYXWWefecbbbdRPJHHHHIIIIJiihiiiii][[ZDC=<=?DEWVTRPKIHGB@??>>>==743310/02446=>>??@@BHIIJPRTVXHFE?>?AFH]]]^klnpnmljhgfdcb`__``UTUUV`aaaaa[YYYZZbbbb`_^^]]^_``OJHGFFFFGKLSPQQQQQQQQQQQPPPPOOOONNMMBA@@ABNLKJIHEDBBBCDCB@?><;:87655420/&%###########,*(&%#############&&&&&&&&&''&&&'''(((((((((((()++*)('%%%%&",c:[23, 53, 117],x:752,y:25,m:[686, 364, 186, 54],p:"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"},
1925:{s:"################%&)***)))))+,---.//01123;<=>?@@@ABBBBA>=<==?@BUTSSONNONNNNOOOOOOOOOOOOOPPQWWWWWNDBA@ABWWPPOOOQWXWWXWWXXXXXWVWeeeeeeeeMLJHGHHGHHJeeefeda`_WRQQMKKKLMMLKKLLLLKKEDCCCCB<;:983110+*)(((**01149:=DDEGLMMLKKLLLLLMMMNSTSZablkihgfdb`__```UTTTUaaaaa][YYYZZbbbb`_^^^^__`a`MIHGFGGGJKQPPQPQPPQPQQQPPPPPOOONNNNMB@@AACMKJIEDDCCCDDCBA?>=<;98764321/)'%##########-,)&%############%%&&&&&&&&&''''((('''((())))))*+**)&%%%%%&",c:[23, 53, 117],x:772,y:10,m:[660, 380, 228, 52],p:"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"},
1935:{s:"##############%&'()*+,,,,,,--,,+,-../023;<==>?@@ABBB@?<:::;=?ADTSSONMNNNNNNNNNOOOOOOOOOPQRVVVWWNBA@@@ANOPPOOPQWWWXWWWXXXXXWWWeeeefffQONLJIJJJJKLhhhhhhhhhihhgedccbbb_]ZXWUTSSRRRRRSRDA@??;9875422478:@@ABTUUTTUUVWYZ]hggggghhijkmnponlkihgfdca```aaUTTTUaaabb][ZZZ[]ccca__^_^__`aaOMHGFFFGGJKJIRRQRRRRRRRRRSSSSSSSSRQQCBAABBNMKKJHDCBBBCDCA@?>=<;98765320/&%###########,,)'&%############%%&&&&&&&'&&%&'''&&&'(())))))*+**)'&%%&&&",c:[24, 53, 110],x:766,y:31,m:[694, 380, 168, 52],p:"UklGRgoFAABXRUJQVlA4IP4EAAAQHACdASqoADQAPkkejESioaEXqGTcKASEs4BeqBzWhBodkejYQXFm8QIeR5n7KV/LgIvxq0+OwmkwPuEY1K8+Lufz9ManD64cDEwWCUdwsfGB2mW9r7rUhSd3EBTjZ1uJbmXlsxUKzKBwtNthyYbAQVJLaDfy7sPyrNPJlJLktv1gDEHfC54LMpH+3Dv4e/A17lmLpp4E/O731/EkScFu7d/vkUT8qVi98zN4QeJs1e2P/Ex5nXoGkzI9zG+sAktYr/KUnMJbusFSAy5sjXIu3Ze2Ci8pF/MX4KJn5FEGHdDWi25VsCt0AAD+hB/in1sNV0P+VuOXyf7taQW/x4sKsR2BXAYUU9WJumiFfZnlD+lOk9u2Ki3/8iXgX9zbb8rWTb/8RN365KcWZUv7Tq6ZKyubfoXGY6PWVG8ZlzU47sziix5zW3P9I+rF0l08hmJAKPEw22b+SWAfJ6FKKgjtNXsxmaPpMw+bPoc+G72qxoL/+G7ZyL6Llv2VBkW8pOveliCYSILc8B+eXQ/zYIjYNZvy32c2Z7Tl5nMbBrIF1981ayRvMMsB8/hoP8hwfcZ6Qors2gXCHcTLOjVSle3BHQwKlnUE9iQNxV2y6++eSBgN4BylJCIciOrv8bG9LuKNpfCnRq38j+npYu0R1xjy+PGzLiMR4X8KO4SEBf2Pp1J5rnVlJg8Wc3f+ntmihWHKZU+GdIHMaexUvCHcQl/pyld49oRCNMq+93nEvnZcFPzybdhJa9iM0gF/TfF51g6fu2DCGV4lu/8cciq9Pz7m7PCV9hrLrvty+SlQyZ0nLdQG0HFim7DRRlAVN1yCaoT7u+/nXZ7AycXYdDmVBQhlCH9SNhkKUYcirgj+dL5Fye29oqcSSyUE/KIdf8C/4Gz86uGhBitsgj5+u4G5UsX+Gf5/pWsBlEzNv81N/tGTsqeeSWJ51Zv77vVrfoQSsYFgUEsyxwL20E9P2VjT5/ZxLPXRIwKDCb1dmzU8/gEykHZA51pwcXvTGPYJs6dMaNZ57pHptoF5ocaeukDM7nGC8l9Odyoic4wfhIPThFBRbcavbB2y3sPXSmICc3mwjceIX22K9c5psYTiLxxhC64z1ZurSY9rvvmuXIemQ+B8+eSVKRtojWUx6V6PQv/8/I/3iajp/ZfgUGnomYUT3q0FGyuot8D9oMFLTO6izi8xiPMhr4Qs7fSSjF3gh6VptTBB8Lp0PVFNd6Qs3YN7hm2+Ft7bhZS5jXmdhuLxcIhRecrjMXckoIvY1Z4U85x30CzpS1nqJvzn7q+CS8snvavLFiRUUPds2ifQ2sEtvCJX5KBsMwBc+tfvOD6IOEoUFgCRkgGXFM0A/eIlv9YYi7DGHLgcJ6fvc5+YvmLrbZsj9uVQa6WsUNJjk4mZxN2Pwx/prRWqeZhmjcqto2XlGMYblAy4mFFwul3i8yK6GTOEShTCY+5sMRGacZlB+us3nrpD58pRmF6DSyxerlyl9mn8FkF1p10eZJh+vv2sHkALfVcyVDPwgNo05CJnczCsDQRxt62/wvw7SLgs9bUIrP9GukZCh/ws6npKHGkpJjjWm6j6Li46beTRt7qQjvwrNqaR2T2SQ8Vv0h4BtgEi9yBEfOsND9kvbUrYM/76PklAr0KE/BK8mQIi+X7G4IVOXCVNc5VltTpdeOEZA0rL05FauCa+UKaMNuvEAnRn2AA="},
1945:{s:"################%&()*****+,-..--,-../023:;<=>>???@@@@?=<<;;=?@CSSSONMNNNNNNNNNOOOOOOONNOPPSWWWWWDBAABBWRQPOPPRWWWWWWWXWWWWWXdeedeeeeeNMLJIIJJJKKhhhhhhhhhhi`^]YXWWWWWXY[^^XWVQPONNNJIG?><988421012389:?@AIJOPQPQVWY```aa`^][Z[]]]cdjnlkihgedb`__```VTTTVa`aaaa[ZZZ[aaaaa^^]]]]^_`aOJHHGFFGIJKJIPPPPQPPPPPPPPPPPOONNNMMCBA@ABMLJJIHDBABBDDCB@?==;:98765331(&%###########,+(&%#############%%%%&&%%%%&'&'&&''&''(((((('''())(&%##%%&",c:[19, 47, 107],x:766,y:27,m:[672, 386, 212, 61],p:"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"},
1955:{s:"###############%&')*++**++,-...--.//0023;<<=>??@AABBBA><<<=?@BSSRRONNNNNNNNNNNNOOOOOONOOPQWVVWWPMBAAABQRPOOOPQWWWWWWWWWWXWWWXeedeeeeeONLKJJJJKKLhhhhhhhhiii`_]YXWWWXXXY[^]XWUTQPOOONIH@>=:98832122499:@@AJKQQQQVWWaaaabb`^]]]]]]^cemmljhhgedb`____`UTTTU``aaa][YYZZ[bbba_^]]]^__```MIHGFFGHJKJIPQPPQQQQQQQPPOOOOONNNMMCA@@ABMLJJIHDCBBCDDCB@?>=<;987653310'&###########,+(&%#############%%&&&&&&&'''&''''''''(()))((')**))'&%%%%%",c:[25, 52, 109],x:768,y:29,m:[678, 381, 206, 49],p:"UklGRsIFAABXRUJQVlA4ILYFAAAwHgCdASrOADEAPkkgjUQioiEjLFM8AGAJCWUAtKOOj+yisipDn1rhc2tPp9557Tev2Z6rr0x6DVk932nimxYOShbAGQWe8DgiMguIJm87UuQxWdpk4X/PJXxrNhFFXi3QvY3WObXJ+FoAY3X8qLy72uvYAxedABGtZ+h01RdXBRjTNz+yabC5+VWOONBO+05S0Ri3GS+IIohzgs4Tf6nq9yx+k48kZeKgwrKyNv36Jk3Ng8JuHupMX2ASCxpGmkQFy8axLSm9JIO2M2rJ1LCbZXEfR+raNqUYohuhOtq16FlLlDlgWwyjIRQm7aymgNHY/Slyh4OUsk9kAP7nr//wzO3EEX00BavKPLmF4MIP22Ta+4VJxtF51+2q1+b/+dljt+zbsd5Udzn/8RkaFwlR+MGgIHqjWkOTaJiJn87/0nRe16fk57snn/tVhDruuXLmLZFh2ARSEgqmsbmMxeonvaWd/cw9GfKL/zGNC0Y4hh7YcYjAJG8HU5emCExmOhIvh1othDQCCIPvg0cw6AaW/jBBq9XUDrpkxOcYQ/ejocKSzELP2REy17matR4Yu/O+VQio7RcfBPP1IMCnvgv2vrc7hpCb+/4JOUmLwoKIWru9lMtNxg/8woc7QhVKsJHT6aD6zRcmlMa5QedKmIcm7JXZrxXNxqBHLWtwu05eXegnahpBCL8xsj+SpNjnTy0yonSSTwVufzzsrqRuM+ARSVk5LhZI5dro4qB1lpCPUFgIYaD07jdvMWMGPgwGPJkpp+8TgDsQ2B76ZzibGrYr5NMPNjUl608GYJ/jwHbVd36qiMjW/M3nSyjzFChYk2EM20K7BaKC6U9cSwDfBb+0pvcg/QC6PbaYcEA9Y69ythuhNS6jwNPrShzVW/KfWw5l8gdiSCbfr3onjt3yVYL4yyOsT7tvtKAWrv3MQeNn3+gb9ceEom0iHQolx9dtHX5336snCgIJM2/iThG2I0Uyl0gFdOFS8CzdI0dv3zMkjHhAhKQaeWExvX1hDDF6kSGu7HSibfLAW/es7X4IIicb2Y8VPFsOb1kUlPpDmz0m26UR7TxfTZlKtrTc5YLvWXn40W23kl5JyfSqJk8e+FJtNzBtEWeTbLbbb+7ERnf8hp/vFRqUcGcJIjZjKeWWwM8ffbcdLliVb7lF0PI55RGg4QM3UVLsGZ170Qm5BLjk2HqsTf721nhWGgGaFlqUDvQmN1Yt18guiSvuPo7nc8GObcmkSw3XuIgF6QOdNsRV0bCIfoseR/RDfyr1BnmT804W9MAcKkOCPtH4vdQHYc7P8iIAsjAAE9kRwkY4aCRLSEtCNT3udPk9ELbd4obh6lY7gf3z7JtLE0QKOdNaShI5+9JnqEmjfjgcjrXAsuLs5mFOgjUq27o0Wn5mDMXb2ATuI6CwXg9ilMa8KszyhcNu39jcmU7m5fMZLMgO13bqzoG6KsLQm8RrfE/j0cyPsgPcEn66gwrOnZ+4KKocg0TtXMM5L3TqxkpU9B8swCm8bY3lYRcriYNurLybQFU+IprJkTK3seR1lcOtoqpubbIi8l634pSDPTM9xDY12Wo3yrxXUG6f4uxsBGD2Ga4JS0ZiGaiTEoWH3PSlBv4nOg2AshymnBush8nFp2QUyFaTQUrUdeHwZ5bIyejn0XrG4WM9O5Y6BhFzKIJOmTjgDnRbAU1xRMR2tajuWZvWiZ6zVxyoQZZiAk3csZW11OEbRwhOOHFgaZ4SSwVeLLj/t6dm1zT2+J3kLTsZquA4rVSbzUHa/8viuLDgqyRQ49NwljF3ADf3wICb7I32UBXAYWnNnqlHi7Wf7O8KyzQEXsXQQeL00DjWVx7RM4MrC0foI4NBI+7UtdeD2PfbXorl1xEbaShNlKpFbl/RTRy2gyMuVxnsA9XE5xxDx8KM+fIclWtWiMqCg555Z8qJAejy06+YoEV8AAAA"},
1965:{s:"###############%%')*****++,-..-,,.//0123;<<<=>?@AABBBA@====?@CSSRRONNNNNNNNNNNNNNOOOOOOOPQWWWWWWMBAABBWQPPOPPWWWXXXXXWXXXXWWXeedeeeeUOMLJIJJJKKhiiiiiiiiZYYYYYYYYYYYYYYZZZZZYXXMKKJB@@@86661/.-./01369?JJJKKMPYYZ[]^^^^^^^_________nmljihfeca_____`UTTTV`aaaaa[ZYZZ[bbba_^]]]]^_``PMIHFFFGGKKIIPPPQQPQQQQQQRRRPNLJJJKLB@@?@@MLJIHGECBCCEDCB@?><;:987654310'%###########-+(&%#############%%&&&%%%&''&&&'''&&''())))((')**))'&%%%%&",c:[19, 49, 108],x:762,y:21,m:[656, 376, 244, 55],p:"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"},
1975:{s:"#############%%&'(**++***+-..///.//000135<<=>?@@ABBBBA@>===?@BETSSPNNOOOOOOOOOOOOONNOOOOOPWWVWWPNBA@ABQRQPOPPQWXXXXWXXXXXWWWYdddeeeeQOMKIIIIIJJLgggggggghgga^[YYXXWXXXXYYYYTQONMMMLA=:8754322111112234568:=@MNNNOPSYZZZZZYYZZZZZ[_benlkihgfdca__```UTTUUaaaaa][YYYZZccba_^^^^^__`a`JIHFFEFFJKMIPQPQQQQQQQQPPOOOONNNNMMCA@@AAMMJJIGECBCCEDCBA?>=<;:98765200(&############+('&%%###########%&&&&&&%&'''&'''''&&'()))))('(**))'&%%%&&",c:[24, 49, 107],x:766,y:28,m:[672, 372, 202, 70],p:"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"},
1985:{s:"###############%%&()+***+++-...--../0023;;<<=>>?@AABAA><<<=@@BTSRRONNNNNNNNNNNOOOOOOONOPPQWVVWWVCBAAABOQPOOOOQWWWWWWWWWWXWWVXeddeeeeeONLJIIJJJKKghghgghhhhhg][[[ZZ[Z]^___[[[RPPPPPPECB?>:98531/--/1468::>?@DFPPPPPQZ[[[```^][]]]]]^mmljhgfecb`___``UTTTU`aaaa][YYYZ[bbba`_^^^^_`a`OKIHGFFGHKKMIPPPQQQQQQQQPPOOOOOONNMMCA@@ABMLJIIHDCBBCDDCB@?==;:987653210(&###########,+(&%#############%%&&&&&&&'''''('''''((()((('')**))'&%%%%&",c:[21, 49, 116],x:768,y:20,m:[682, 366, 194, 72],p:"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"},
1995:{s:"###############%%&()+***+++-...--../0023;;<<=>>?@AABAA><<<=@@BTSRRONNNNNNNNNNNOOOOOOONOPPQWVVWWVCBAAABOQPOOOOQWWWWWWWWWWXWWVXeddeeeeeONLJIIJJJKKghghgggghhhh^[[ZZZZZ]^___[[ZYPOOOPPOOO?G:97530-,+-/2468:>D@CEPPOOOPZZZ[```_][[][[]]npojhgfecb`___``UTTTU`aaaa][YYYZ[bbba`_^^^^_`a`OKIHGFFGHKKMIPPPQQQQQQQQPPOOOOOONNMMCA@@ABMLJIIHDCBBCDDCB@?==;:987653210(&###########,+(&%#############%%&&&&&&&'''''('''''((()((('')**))'&%%%%&",c:[0, 19, 69],x:768,y:17,m:[690, 379, 188, 50],p:"UklGRvACAABXRUJQVlA4IOQCAACwFQCdASq8ADIAPkkkj0YioiOjIXgJ6HAJCWkAzA3AA7G4ylAWq9qjM/AmVNyqpZcyJqPXhHnXKbaBFC6W0bmBep+z3wnC+iZQBJ4PdTFCYylXW4Sknwq434Nm/7N8KEcoplCJMhUHO1+IcQh5deQZeLNmnIhiQhh28O4pWT4uPRZuPOIukDLqR1Gb/5ciqamZxdhSnyCiLUQkPhhXI2CbLBr4a/tpSXfx3fozAL5Kh5eAjwYegAD+9Ug7Lq/5ddunxf743v2l6T//ME+3Ptz5Jf/xDmt3c5sEdLLc75IbvRokrhaEMXatoPRSN7sizO6v7EvnHlikpwDtxH8QmLwn/QEP0P4wncF7FnHw1nzvghfIwkKvmWYZ5oDO5VfvwUriBqKyhklXDS/QR3MoFcsiGLNAv6gO9V7Gk+VDBY7Qr7tcwalTHrHfnrZ+il+dRK7nMhms979JJm8kac3k/Ehr99SWXhncxa/KDClx4xITWAL6jGfzE08GtnxJnj/qybfcmdiC/eKEz8I89Q2MKMHM5dq8aOkJxyCH3WwULpLLCFCKwA8qx3LrTmBiEk0A3HZ6O8K++l1EMXBighEbboPoAh+eUD5jzMSLy23hpbLUfm1GwnmgBPN3n+bs9A1zR0rGevCq0wbkCDvkCk/o+dMiFnjqkWc3Kc3yMPShTnGZFrT/rKxkbb3T/FZYC28Za/ZttyaxS/jAnz+YhQdfopyZOdM5Joyeat08VCo1tKPEiRaou5DPWgSECoumN2ixaJ/eXxnR4SpG5lMiME53sPwbx8vHxfCHqH7j+rSGRq9YH9jpDGdFpcRoZKJzE5Zg9NKfDQuxNu4FaLPMyrbauDu+TdzGe+OuTYNC/6wngGAAU7cBhlme0aGsGgqOurCt4Im9NsvLoKDqiCpg1TmvmmIB8rJ9CUiITcvOiqJMMAvMjbptu/vVisYLinL0HwypLWIlTTaFJz7m6uAk8BQXHUtzrbgAAA=="},
2005:{s:"###############%%&()+***+++-...--../0023;;<<=>>?@AABAA><<<=@@BTSRRONNNNNNNNNNNOOOOOOONOPPQWVVWWVCBAAABOQPOOOOQWWWWWWWWWWXWWVXeddeeeeeONLJIIJJJKKghghgggghhih^][][ZZZ]]___[[ZYPPPPPPPDa?G:97530.,+-024689<>BCDOOOOOP[]]]`aa^][[[[[[]npojhgfecb`___``UTTTU`aaaa][YYYZ[bbba`_^^^^_`a`OKIHGFFGHKKMIPPPQQQQQQQQPPOOOOOONNMMCA@@ABMLJIIHDCBBCDDCB@?==;:987653210(&###########,+(&%#############%%&&&&&&&'''''('''''((()((('')**))'&%%%%&",c:[0, 17, 64],x:770,y:17,m:[690, 377, 190, 61],p:"UklGRiwEAABXRUJQVlA4ICAEAABwFgCdASq+AD0APkkgjUSioiEUXsTMKASEs4BkwFXKUtb/i8qMDeZB9/qzSh/oQoLh8ZNJsMHAIjYUEWwvRLXSj1Fo+NchO0WVn758kE4HDmzIR7J9jfPDwaBZpNVlrYu21pIiFViRIQqboOx1OeqqXSZhNFRrFkxWz50MRG2VidMnrw5xIcbGRBILUXM6pdxnPXfSjgIMizHJv+MqhywAIKGoVLXeLawsXWWWwP228XoHA5YvzkKJsE7AAAD+6vELZ67IBk44nt2LdtCRFhIjrVXq7nvX//MH8/X7+fPkL//JT/ru/KLnH36HISet6EcfA5ul7/pq5UxMFaGX7IDQZWvgms+pnVyROg4TE4o5qRERl9qHQM/ZI9dfLGSltiTsudFYAxl1HY8vCrBW0SPMBi7y+6x3Pik4qXEXRu73Qy2/K5+C9OW4dfyt4Pv0zZGWsjQZREJHm3TTigL80n8d1q8jx2hVSe0fh1fwEf6DufsxPwvroYZbnpIeGxIhv3Q1Jl9puZ5CgtoG1NbRxHwfKVyPS3TCd0/siJ0arhjeH91p7yogyTkCDqEbLIAd9oL5JcyfHzmVtENgyTuiekkv3Kf996xgKQDvIzvpOcZQbcIJ6nuz4PUyyTCUV936Nw9EVV/mWBQslBsWLbrP0PSQ7XiqeoMxxc2RF5QT91uiR1ntZnyg8f0dgUjcFXoivpKfiaFXG4JN+6HA5AjNHyspXoCiqxSWgUICIQWgtHXaUmsdEHaR1qTdunnRGLddH7/yEnYn6/UP4cUA4yDyFmQAD8GS4AuKc/K5z7haUWZ3gXn04ROCRQUXHS0y9QNZ+DYumLkRWOIFqL6iktaIBeq4ZKg4IXkwlsLUsAl2dxel3WqRvoDqxvC5MfBjTr6TYG/FhUnqY2xeXm4kq7yCDzb8G6jBT3nW9mwWplmAhX+s+Lnt0YhZPlwt+s68Dm6OVx9BbLySr+JTTRqTYrs1LaDKsBPe5EA7jKbUefaTEfdYguu7fhqvuQ+iLg5nLY+wLajGPNVlBDf1mT/u7IOh3kHQQz1P3b3KcbdxAqjQZr7Ti+pxXLjfx7zQh3cpQm+ofwkH1UAnwYPf4xbDT48X51ox4ltWEp2OW93PtAtXh9rwXJdBZhz5DU1E625Z1zFIHJJ1TGZ7Bspi4EsP4mNwoPswafIuMnpaI81AwXlUxEoTtqWCFaFkgJxaxAqVlnrnCW3ZojpTaHfknJkuyjwPkcYHoevxA/ubmCA/vF+lXAtVINazLmPTmUG2C/bfCgs2ke6xW81mH3bsBTwjvOLgjFkTwlCNVYFbhyjTVkNXeozF1BObkINVQNfy2NqVQPZQ7npCfZThl5JtR2bS1cfMI3AcYEOUyZC+T6j8+ZQufQa4hdVJ0pJf216EHJrU5TYAAAA="}};
var HR=3600e3,MIN=6e4,W=1672,H=941,C=205; /* C: how far the view tilts up, in street pixels */
var ds=document.getElementById('dom-stage'),plaque=document.getElementById('plaque');if(!ds||!plaque)return;

/* ---------- the clock ---------- */
var OFF=0,DEAD=false,realNow=sharedNow;
function readHash(){var m=String(location.hash||'').match(/nye=(-?\d+(?:\.\d+)?|off)/i);if(!m)return;
 DEAD=/off/i.test(m[1]);var y=new Date(realNow()-5*HR).getUTCFullYear()+1;OFF=DEAD?0:Date.UTC(y,0,1,5)-parseFloat(m[1])*1000-realNow();}
readHash();
/* in a test the whole page, its clock and its night light run on the pretend time */
sharedNow=function(){return realNow()+OFF};
function T(){return sharedNow()}
/* midnight Eastern of the New Year nearest t (Eastern is always UTC-5 then) */
function midOf(t){var d=new Date(t-5*HR),m=d.getUTCMonth(),y=d.getUTCFullYear();return m===11?Date.UTC(y+1,0,1,5):m===0?Date.UTC(y,0,1,5):NaN}
function rel(){var t=T();return t-midOf(t)} /* ms from midnight; NaN outside December and January */
function within(r,a,b){return !DEAD&&r>=a&&r<b}
function yearNo(){return new Date(midOf(T())).getUTCFullYear()}
function pad(n){return(n<10?'0':'')+n}
function smooth01(x){x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
function rng(s){return function(){s|=0;s=s+0x6D2B79F5|0;var q=Math.imul(s^s>>>15,1|s);q=q+Math.imul(q^q>>>7,61|q)^q;return((q^q>>>14)>>>0)/4294967296}}

/* ---------- parts, made when the evening starts and removed when it ends ---------- */
var U=null,css=null;
function cv(id,x,y,w,h,s,z,par){var c=document.createElement('canvas');c.id='nye-'+id;c.width=Math.round(w*s);c.height=Math.round(h*s);
 c.style.cssText='position:absolute;pointer-events:none;left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px;z-index:'+z;(par||ds).appendChild(c);return c}
function setup(){
 if(U)return;
 if(!css){css=document.createElement('style');css.textContent=
  '#nye-cam{position:fixed;left:0;top:0;right:0;bottom:0}#nye-cam.glide{transition:transform 9s cubic-bezier(.45,0,.3,1)}'+
  '#nye-line{white-space:nowrap;letter-spacing:.09em;font-weight:bold;margin-left:auto;margin-right:1.2em;font-variant-numeric:tabular-nums;color:#ffe7a6}'+
  '#nye-ball,#nye-ball2,#nye-glow{will-change:transform}#nye-ballbox{position:absolute;left:0;top:0;width:0;height:0;z-index:5;will-change:transform}'+
  '#nye-ballbox.drop{transition:transform 1s linear}#nye-ballbox.rise{transition:transform 16s cubic-bezier(.4,0,.4,1)}'+
  '#nye-ball2{animation:nyeTw 1.7s ease-in-out infinite alternate}@keyframes nyeTw{from{opacity:0}to{opacity:1}}'+
  '#nye-glow{opacity:.6;transition:opacity 1.5s ease}#nye-glow.last{opacity:.85}#nye-glow.boom{animation:nyeBoom 3.5s ease-out}'+
  '@keyframes nyeBoom{0%{transform:scale(1);opacity:1}18%{transform:scale(2.6);opacity:1}100%{transform:scale(1);opacity:.6}}'+
  '#nye-num{opacity:0;transition:opacity 1.2s ease}#nye-num.on{opacity:1}#nye-num.pop{animation:nyePop .8s ease-out}@keyframes nyePop{0%{transform:scale(1.14)}100%{transform:scale(1)}}'+
  '#nye-marq{transition:opacity .8s ease}';document.head.appendChild(css)}
 var cam=document.createElement('div');cam.id='nye-cam';ds.parentNode.insertBefore(cam,ds);cam.appendChild(ds);ds.style.overflow='visible';
 U={cam:cam,era:0,up:null,first:true};
 U.sky=cv('sky',0,-C-6,W,C+36,1,2);
 U.fw=cv('fw',0,-C,W,C+175,.6,3);U.flash=cv('flash',0,-C,W,H,.03,4);U.fw.style.display=U.flash.style.display='none';
 U.pole=cv('pole',0,0,10,C+60,2,4);
 var box=document.createElement('div');box.id='nye-ballbox';ds.appendChild(box);U.box=box;
 U.glow=cv('glow',-130,-130,260,260,.5,0,box);U.b1=cv('ball',-42,-42,84,84,2,1,box);U.b2=cv('ball2',-42,-42,84,84,2,2,box);
 drawGlow(U.glow);drawBall(U.b1,7);drawBall(U.b2,91);drawPole(U.pole);
 U.num=cv('num',880,-172,560,250,1.15,6);
 U.marq=cv('marq',660,380,220,50,2,2);U.marq.style.opacity='0';
 U.lit=cv('litter',0,640,W,301,.8,1);U.lit.style.display='none';
 U.cf=cv('cf',0,-C,W,H,.6,2400);U.cf.style.display='none';
 for(var y in ERA)patchImg(y);
 var s=document.createElement('span');s.id='nye-line';var ck=document.getElementById('clock');plaque.insertBefore(s,ck);U.line=s;
}
function teardown(){
 if(!U)return;dropVeil();var u=U;U=null;
 u.cam.parentNode.insertBefore(ds,u.cam);u.cam.parentNode.removeChild(u.cam);ds.style.overflow='';
 ['sky','fw','flash','pole','box','num','marq','lit','cf','line'].forEach(function(k){var e=u[k];if(e&&e.parentNode)e.parentNode.removeChild(e)});
}

/* ---------- pictures ---------- */
function drawGlow(c){var k=c.getContext('2d'),r=c.width/2,g=k.createRadialGradient(r,r,0,r,r,r);
 g.addColorStop(0,'rgba(255,240,190,.95)');g.addColorStop(.3,'rgba(255,214,120,.5)');g.addColorStop(.6,'rgba(255,190,90,.14)');g.addColorStop(1,'rgba(255,180,80,0)');k.fillStyle=g;k.fillRect(0,0,r*2,r*2)}
function drawPole(c){var k=c.getContext('2d'),g=k.createLinearGradient(4,0,c.width-4,0);g.addColorStop(0,'#4c3812');g.addColorStop(.4,'#f6e2a2');g.addColorStop(1,'#7c5b20');
 k.fillStyle=g;k.fillRect(6,8,c.width-12,c.height);k.beginPath();k.arc(c.width/2,8,7,0,6.2832);k.fill()}
function drawBall(c,seed){var k=c.getContext('2d'),S=c.width,o=S/2,r=S/2-3,q=rng(seed),NL=10,NM=14,i,j;
 k.save();k.beginPath();k.arc(o,o,r,0,6.2832);k.clip();
 var g=k.createRadialGradient(o-.3*r,o-.35*r,r*.05,o,o,r*1.05);g.addColorStop(0,'#fffdf0');g.addColorStop(.35,'#ffdf86');g.addColorStop(.75,'#c08f34');g.addColorStop(1,'#6b4b16');k.fillStyle=g;k.fillRect(0,0,S,S);
 function P(f,l){return[o+r*Math.cos(f)*Math.sin(l),o-r*Math.sin(f)]}
 for(j=0;j<NL;j++)for(i=0;i<NM;i++){var f1=-Math.PI/2+Math.PI*j/NL,f2=f1+Math.PI/NL,l1=-Math.PI/2+Math.PI*i/NM,l2=l1+Math.PI/NM,a=P(f1,l1),b=P(f1,l2),d=P(f2,l2),e=P(f2,l1),v=q();
  k.beginPath();k.moveTo(a[0],a[1]);k.lineTo(b[0],b[1]);k.lineTo(d[0],d[1]);k.lineTo(e[0],e[1]);k.closePath();
  k.fillStyle=v>.8?'rgba(255,255,248,.85)':v>.5?'rgba(255,246,210,.3)':'rgba(70,40,5,'+(v*.4).toFixed(2)+')';k.fill();k.strokeStyle='rgba(80,52,10,.4)';k.lineWidth=.9;k.stroke()}
 var h=k.createRadialGradient(o-.36*r,o-.42*r,0,o-.36*r,o-.42*r,r*.5);h.addColorStop(0,'rgba(255,255,255,.9)');h.addColorStop(1,'rgba(255,255,255,0)');k.fillStyle=h;k.fillRect(0,0,S,S);k.restore();
 k.beginPath();k.arc(o,o,r-.5,0,6.2832);k.strokeStyle='rgba(70,45,8,.7)';k.lineWidth=1.5;k.stroke()}

/* where the rooftops meet the sky, one height every 4 pixels, read off each decade's painting */
function roof(y){var s=ERA[y].s,a=[];for(var i=0;i<s.length;i++)a.push((s.charCodeAt(i)-35)*2);return a}
function roofPath(k,a,dy,bottom,sc){k.beginPath();k.moveTo(0,bottom);for(var i=0;i<a.length;i++){k.lineTo(i*4*sc,(a[i]+dy)*sc);k.lineTo((i*4+4)*sc,(a[i]+dy)*sc)}k.lineTo(W*sc,bottom);k.closePath()}
function drawSky(y){
 var c=U.sky,k=c.getContext('2d'),a=roof(y),e=ERA[y],T0=C+6,q=rng(1231),i;k.globalCompositeOperation='source-over';k.clearRect(0,0,c.width,c.height);
 function col(m,al){return'rgba('+e.c.map(function(v){return Math.round(v*m)}).join(',')+','+al+')'}
 var g=k.createLinearGradient(0,0,0,c.height);g.addColorStop(0,col(.62,1));g.addColorStop(T0/c.height,col(1,1));g.addColorStop(1,col(1.02,0));k.fillStyle=g;k.fillRect(0,0,c.width,c.height);
 for(i=0;i<70;i++){var x=q()*W,yy=q()*(T0-20),r=.5+q()*.8;k.globalAlpha=(.25+.6*q())*(1-yy/T0*.7);k.fillStyle='#e8efff';k.beginPath();k.arc(x,yy,r,0,6.2832);k.fill()}
 k.globalAlpha=1;
 k.globalCompositeOperation='destination-out';roofPath(k,a,T0,c.height,1);k.fill();k.globalCompositeOperation='source-over';
 /* the corner buildings touch the top of the painting: finish them with a cap of snow */
 for(i=0;i<a.length;i++){if(a[i]>2)continue;var j=i;while(j+1<a.length&&a[j+1]<=2)j++;
  var x0=i*4,x1=j*4+4,n=Math.max(1,Math.round((x1-x0)/26)),l=x0===0?-14:x0-2,w=(x1-l+(x1>=W?14:2))/n;
  for(var m=0;m<n;m++){var hh=6+q()*5,cx=l+(m+.5)*w,s=k.createLinearGradient(0,T0-hh,0,T0+3);s.addColorStop(0,'#d9d4ec');s.addColorStop(.55,'#b3a9cb');s.addColorStop(1,'#8d82a8');k.fillStyle=s;
   k.beginPath();k.ellipse(cx,T0+2,w*.68,hh+2,0,Math.PI,Math.PI*2);k.lineTo(cx-w*.68,T0+2);k.fill()}
  i=j}
}

/* ---------- the marquee ---------- */
var PATCH={},FONT="'sans-serif-condensed','Arial Narrow','Roboto Condensed',Arial,sans-serif";
function patchImg(y){if(!ERA[y].p)return null;var im=PATCH[y];if(!im){im=PATCH[y]=new Image();im.onload=function(){im.ok=1;if(U&&+y===year){U.mk='';sec()}};im.src='data:image/webp;base64,'+ERA[y].p}return im}
function marqueeRect(y){return ERA[y].m||[660,326,226,128]}
function drawMarquee(y,txt){
 var key=y+'|'+txt;if(U.mk===key)return;var c=U.marq,m=marqueeRect(y),k=c.getContext('2d'),im=PATCH[y];
 if(ERA[y].p){im=patchImg(y);if(!im.ok)return}
 U.mk=key;c.width=m[2]*2;c.height=m[3]*2;c.style.left=m[0]+'px';c.style.top=m[1]+'px';c.style.width=m[2]+'px';c.style.height=m[3]+'px';
 var w=c.width,h=c.height;
 if(im)k.drawImage(im,0,0,w,h);
 else{ /* the 1900s picture house has a poster, not a marquee: hang a painted board over it */
  k.fillStyle='#5b1a14';k.fillRect(0,0,w,h);k.strokeStyle='#d9b25c';k.lineWidth=5;k.strokeRect(9,9,w-18,h-18);
  var g=k.createLinearGradient(0,0,0,h);g.addColorStop(0,'#fff0c4');g.addColorStop(1,'#eccf8e');k.fillStyle=g;k.fillRect(20,20,w-40,h-40)}
 var lines=im?[txt]:txt.split('|');if(im)lines=[txt.replace(/\|/g,' ')];
 var lh=h/(lines.length+(im?0:.5)),serif=!im;
 lines.forEach(function(s,li){
  var fs=im?Math.min(84,h*(s.length<6?.86:.78)):lines.length<2?130:Math.min(84,lh*.95);k.font='bold '+fs+'px '+(serif?"'Noto Serif','Times New Roman',serif":FONT);
  var tw=k.measureText(s).width,mx=w*(im?.88:.8),sx=Math.min(1,mx/tw),yc=im?h*.5:h*.5+(li-(lines.length-1)/2)*lh;
  if(sx<.72){fs*=sx/.72;sx=.72;k.font='bold '+fs+'px '+(serif?"'Noto Serif','Times New Roman',serif":FONT);sx=Math.min(1,mx/k.measureText(s).width)}
  k.fillStyle='#1d140d';k.textAlign='left';k.textBaseline='alphabetic';tw=k.measureText(s).width*sx;var x=w/2-tw/2;
  for(var i=0;i<s.length;i++){var a=k.measureText(s[i]).width*sx,u=(x+a/2-w/2)/(w/2),sag=im?6*(1-u*u)-3:0;k.save();k.translate(x,yc+fs*.36+sag);k.scale(sx,1);k.fillText(s[i],0,0);k.restore();x+=a}
 });
}
function marqueeText(r){
 if(within(r,-6*HR,-HR)){var s=Math.floor(T()/1000)%30;return s<18?'':s<24?'NEW|YEAR\u2019S|EVE':'BALL DROP|AT|MIDNIGHT'}
 if(within(r,-HR,0)){var n=Math.ceil(-r/1000);return Math.floor(n/60)+':'+pad(n%60)}
 if(within(r,0,2*HR))return Math.floor(r/6000)%2?String(yearNo()):'HAPPY|NEW|YEAR';
 return''}

/* ---------- the big gold numbers in the sky ---------- */
function gold(k,s,x,y,fs,maxw){
 k.font="bold "+fs+"px 'Noto Serif','Times New Roman',serif";k.textAlign='center';k.textBaseline='alphabetic';
 var w=k.measureText(s).width,sx=Math.min(1,maxw/w),t=y-fs*.7,g=k.createLinearGradient(0,t,0,y);
 g.addColorStop(0,'#fffbe6');g.addColorStop(.3,'#ffe596');g.addColorStop(.52,'#dcae4c');g.addColorStop(.7,'#f8da88');g.addColorStop(1,'#b0832f');
 k.save();k.translate(x,0);k.scale(sx,1);k.shadowColor='rgba(0,0,0,.85)';k.shadowBlur=fs*.09;k.shadowOffsetY=fs*.02;k.lineJoin='round';k.lineWidth=fs*.045;k.strokeStyle='#3a2506';k.strokeText(s,0,y);k.shadowColor='transparent';k.fillStyle=g;k.fillText(s,0,y);k.restore()}
function drawNum(txt,sub){
 var key=txt+'|'+sub;if(U.nk===key)return;U.nk=key;var c=U.num,k=c.getContext('2d'),s=1.15,w=560,h=250;k.setTransform(s,0,0,s,0,0);k.clearRect(0,0,w,h);
 if(sub){gold(k,sub,w/2,46,40,w-30);gold(k,txt,w/2,206,205,w-40)}else gold(k,txt,w/2,196,245,w-40);
 c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop')}

/* ---------- confetti lying on the street after midnight ---------- */
var COL=['#f4cd55','#e8473c','#f4f1ea','#4aa6f0','#9b59c6','#3fca7a','#f19ac2'];
function drawLitter(p){var n=Math.round(560*p);if(U.ln===n)return;U.ln=n;var c=U.lit,k=c.getContext('2d'),q=rng(20270101),s=.8;k.setTransform(s,0,0,s,0,0);k.clearRect(0,0,W,301);
 for(var i=0;i<n;i++){var y=q(),x=q()*W,z=20+y*y*270+q()*12,sz=5+z/301*8,a=q()*3.14,f=.3+.3*q(),ci=(q()*7)|0;k.save();k.translate(x,z);k.scale(1,.55);k.rotate(a);k.globalAlpha=.95;k.fillStyle=COL[ci];k.fillRect(-sz/2,-sz*f/2,sz,sz*f);k.restore()}}

/* ---------- every second ---------- */
/* the walk through the decades. Seconds from midnight; every change falls on a whole second of the shared clock, so the TVs change together */
var STEP=322,BACK=54,LAST=660,ALL=YEARS.slice().sort(function(a,b){return a-b}),NY=ALL.length;
function natural(ms){return YEARS[Math.floor(ms/interval)%YEARS.length]}
function walkAt(s){ /* the decade for that second, or 0 for the usual schedule */
 if(!(s>=-3600&&s<LAST))return 0;
 if(s<60)return ALL[Math.max(0,Math.min(NY-1,Math.floor((s+3600)/STEP)))];
 return ALL[Math.max(0,NY-2-Math.floor((s-60)/BACK))]}
function nextTurn(s){ /* when the next change comes, and to what */
 var at;if(s<-3600)at=-3600;else if(s<-3600+STEP*(NY-1))at=-3600+STEP*(Math.floor((s+3600)/STEP)+1);else if(s<60)at=60;
 else if(s<60+BACK*(NY-2))at=60+BACK*(Math.floor((s-60)/BACK)+1);else if(s<LAST)at=LAST;else return null;
 return{at:at,y:walkAt(at)||natural(midOf(T())+at*1000)}}
/* the next decade is fetched and unpacked ahead of its turn, one picture at a time, so the change itself costs one frame */
var PRE={},media0=prepareMedia,image0=image;
prepareMedia=function(y){return PRE[y]?PRE[y].media:media0(y)};
image=function(y,name,m){var q=PRE[y]&&PRE[y].imgs[name];return q?Promise.resolve([name,q]):image0(y,name,m)};
function preload(y){if(PRE[y]||y===year||loadingYear===y)return;var q=PRE[y]={imgs:{},done:false};q.media=media0(y);
 q.media.then(function(m){var names=['night','day'].concat(ERAS[y].assets.filter(function(n){return n!=='day'&&n!=='night'})),i=0;
  (function go(){if(i>=names.length||PRE[y]!==q){q.done=true;return}var n=names[i++];
   image0(y,n,m).then(function(a){var im=a[1];return(im.decode?im.decode():Promise.resolve()).catch(function(){}).then(function(){q.imgs[n]=im})}).catch(function(){}).then(function(){setTimeout(go,60)})})()
 }).catch(function(){if(PRE[y]===q)delete PRE[y]})}
/* the old street stays on top for a moment and fades, so the change is a dissolve and never a blank */
var veil=null;
function dropVeil(){if(veil&&veil.parentNode)veil.parentNode.removeChild(veil);veil=null}
function makeVeil(){if(veil||!U)return;var v=veil=document.createElement('img');v.className='plate';v.id='nye-veil';v.alt='';v._y=year;v.style.transition='opacity 1.3s ease';v.src=dn.src;
 (v.decode?v.decode():Promise.resolve()).catch(function(){}).then(function(){if(veil===v&&U&&v._y===year)ds.insertBefore(v,dn.nextSibling);else if(veil===v)veil=null})}
var build0=domBuild;domBuild=function(){build0.apply(this,arguments);delete PRE[year];
 if(!U)return;
 try{if(U.era&&U.era!==year)sec();var v=veil;if(v&&v._y!==year){if(!v.parentNode){dropVeil();return}setTimeout(function(){v.style.opacity='0'},250);setTimeout(function(){if(veil===v)dropVeil();else if(v.parentNode)v.parentNode.removeChild(v)},1800)}}catch(e){console.error('nye build',e)}};
var pinned='';
function walk(r){
 var s=Math.floor(r/1000+.02),y=DEAD||r!==r?0:walkAt(s);
 if(y&&(requested==='auto'||pinned&&requested===pinned)){pinned=requested=String(y)}
 else if(!y&&pinned){if(requested===pinned)requested='auto';pinned=''}
 if(DEAD||r!==r||!(requested==='auto'||pinned)||s<-3600-90||s>=LAST)return;
 var n=nextTurn(s);if(!n||n.y===year)return;var left=n.at-s,lead=n.at===60?300:n.at>60?44:60;
 if(left<=lead&&year&&(!y||y===year))preload(n.y);
 if(left<=6&&left>0&&(!y||y===year))makeVeil()}
function cls(e,c,on){if(e.classList.contains(c)!==on)e.classList.toggle(c,on)}
function show(e,on){var d=on?'':'none';if(e.style.display!==d)e.style.display=d}
function sec(){
 var r=rel(),on=within(r,-6*HR,2*HR);
 walk(r);
 music(r);
 if(!on){if(U)teardown();return}
 if(!ready||!year||!ERA[year])return;
 setup();var e=ERA[year];
 if(U.era!==year){U.era=year;U.mk='';drawSky(year);U.mask=null}
 /* the view: tilted up from 11:55 PM to 12:10 AM */
 var up=within(r,-5*MIN,10*MIN),px=up?C*ds.getBoundingClientRect().height/H:0,tf=px?'translateY('+px.toFixed(1)+'px)':'none';
 if(U.up!==up){cls(U.cam,'glide',U.up!==null&&!U.first);U.up=up;U.swap=T()+(U.first?0:4500);cls(U.box,'rise',up&&!U.first&&r<-4.5*MIN)}
 if(U.cam.style.transform!==tf)U.cam.style.transform=tf;
 /* the ball: rests on the tower, climbs at 11:55, comes down through the last minute, stays lit until 2 AM */
 var home=e.y+16,top=-C+92,p=up&&r<0?Math.max(0,Math.min(1,(r+1000+MIN)/MIN)):1,yb=Math.round(top+(home-top)*p);
 if(r>=-MIN-1500){cls(U.box,'rise',false);cls(U.box,'drop',r>=-MIN-1500&&r<0&&!U.first)}
 var bt='translate('+e.x+'px,'+yb+'px)';if(U.bt!==bt){U.bt=bt;U.box.style.transform=bt}
 U.pole.style.left=(e.x-5)+'px';U.pole.style.top=(top-62)+'px';
 var ph=(e.y+10-(top-62))+'px';if(U.pole.style.height!==ph)U.pole.style.height=ph;show(U.pole,up||r<0&&r>-5*MIN||U.swap>T());
 cls(U.glow,'last',within(r,-MIN,0));cls(U.glow,'boom',within(r,0,3500));
 /* the marquee, once this decade's painting is up */
 var mt=marqueeText(r);if(mt)drawMarquee(year,mt);U.marq.style.opacity=mt&&U.mk===year+'|'+mt?'1':mt?U.marq.style.opacity:'0';
 /* the line at the top */
 var l='';if(within(r,-6*HR,-HR)){var m=Math.ceil(-r/MIN);l='New Year\u2019s Eve \u00b7 midnight in '+Math.floor(m/60)+':'+pad(m%60)}
 else if(within(r,-HR,-MIN)){var n=Math.ceil(-r/1000);l='New Year\u2019s Eve \u00b7 '+Math.floor(n/60)+':'+pad(n%60)}
 else if(within(r,-MIN,0))l='New Year\u2019s Eve';else l='Happy New Year '+yearNo();
 if(U.line.textContent!==l)U.line.textContent=l;
 /* the numbers in the sky */
 var big=within(r,-MIN,0)?String(Math.ceil(-r/1000)):within(r,0,95e3)?String(yearNo()):'';
 if(big)drawNum(big,r>=0?'HAPPY NEW YEAR':'');cls(U.num,'on',!!big);
 /* confetti on the ground builds for ten minutes and stays */
 show(U.lit,r>4000);if(r>4000)drawLitter(Math.round(20*smooth01((r-4000)/90e3))/20);
 var fx=within(r,-1500,10*MIN+6000);show(U.fw,fx);show(U.flash,fx);show(U.cf,fx);if(fx)startFx();
 U.first=false;
}
function tick(){try{sec()}catch(e){console.error('nye',e)}var ms=1000-(T()%1000);setTimeout(tick,ms<30?ms+1000:ms+4)}

/* ---------- fireworks and confetti, only between midnight and 12:10 ---------- */
var FWC=['#ffd36b','#ff5a4f','#7dff95','#74bcff','#fff4e0','#d99aff','#ffab52'],RGB=['255,205,110','255,100,85','130,255,160','120,185,255','255,240,215','215,155,255','255,175,90'],SLOT=200,END=10*MIN;
function rate(s){return s<45?.45:s<120?.24:s<575?.1:s<597?.5:0}
function bursts(r){var out=[],a=Math.max(0,Math.floor((r-3500)/SLOT)),b=Math.floor((r+950)/SLOT);
 for(var k=a;k<=b;k++){var ts=k*SLOT;if(ts>END)break;var q0=rng(k*977+31),many=k===0?3:q0()<rate(ts/1000)?1:0;
  for(var j=0;j<many;j++){var q=rng(k*977+31+j*7919);q();out.push({tb:ts+q()*150,x:.07+.8*q(),y:q(),c:(q()*7)|0,c2:(q()*7)|0,ty:(q()*4)|0,n:84+((q()*40)|0),sp:.21+.1*q(),seed:k*31+j})}}return out}
function maskFor(){if(U.mask)return U.mask;var c=document.createElement('canvas'),s=U.fw.width/W;c.width=U.fw.width;c.height=U.fw.height;var k=c.getContext('2d');roofPath(k,roof(U.era),C,c.height,s);k.fill();return U.mask=c}
function drawFw(r,qual){
 var c=U.fw,k=c.getContext('2d'),w=c.width,s=w/W,h=c.height,B=bursts(r),fk=U.flash.getContext('2d'),fw=U.flash.width,fh=U.flash.height,G={},i;
 k.globalCompositeOperation='source-over';k.globalAlpha=1;k.clearRect(0,0,w,h);fk.clearRect(0,0,fw,fh);
 function seg(ci,lv,a,b,d,e){var y=ci*4+lv;(G[y]=G[y]||[]).push(a,b,d,e)}
 k.globalCompositeOperation='lighter';
 for(i=0;i<B.length;i++){var b=B[i],a=(r-b.tb)/1000,bx=b.x*w,by=(18+b.y*165)*s;
  if(a<0){if(a<-.9)continue;var u=1+a/.9,ez=1-(1-u)*(1-u),ry=h+(by-h)*ez;seg(6,0,bx,ry+16*s*2,bx,ry);continue}
  var wil=b.ty===2,L=wil?3.4:2.5;if(a>L)continue;
  if(a<.7){var f=1-a/.7,R=w*.11,g=k.createRadialGradient(bx,by,0,bx,by,R);g.addColorStop(0,'rgba('+RGB[b.c]+','+(.55*f).toFixed(3)+')');g.addColorStop(1,'rgba('+RGB[b.c]+',0)');k.globalAlpha=1;k.fillStyle=g;k.fillRect(bx-R,by-R,R*2,R*2);
   var fx=b.x*fw,fy=(by/s)/H*fh,fr=fw*.42,fg=fk.createRadialGradient(fx,fy,0,fx,fy,fr);fg.addColorStop(0,'rgba('+RGB[b.c]+','+(.26*f).toFixed(3)+')');fg.addColorStop(1,'rgba('+RGB[b.c]+',0)');fk.fillStyle=fg;fk.fillRect(0,0,fw,fh)}
  var K=2.4,gv=(wil?46:22)*s,v=b.sp*w,f1=(1-Math.exp(-K*a))/K,a0=Math.max(0,a-(wil?.3:.24)),f0=(1-Math.exp(-K*a0))/K,al=Math.pow(1-a/L,1.4),lv=al>.6?0:al>.27?1:al>.05?2:3;if(lv===3)continue;
  var q=rng(b.seed),n=Math.round(b.n*qual);
  for(var p=0;p<n;p++){var th=6.2832*p/n+q()*.25,sp=b.ty===1?(p%3?1:.5):.28+.72*Math.sqrt(q()),ci=b.ty===3&&p%2?b.c2:b.c;if(a>L*.6&&((p*7+((a*14)|0))%3===0))continue;
   var cx=Math.cos(th)*sp*v,cy=Math.sin(th)*sp*v;seg(ci,lv,bx+cx*f0,by+cy*f0+gv*a0*a0,bx+cx*f1,by+cy*f1+gv*a*a)}}
 k.lineCap='round';
 for(var key in G){var ar=G[key],lv2=key%4;k.strokeStyle=FWC[(key/4)|0];k.beginPath();for(i=0;i<ar.length;i+=4){k.moveTo(ar[i],ar[i+1]);k.lineTo(ar[i+2],ar[i+3])}
  if(qual>.6){k.lineWidth=5;k.globalAlpha=lv2===0?.3:lv2===1?.17:.07;k.stroke()}k.lineWidth=1.7;k.globalAlpha=lv2===0?1:lv2===1?.72:.36;k.stroke()
  /* bright tips */
  if(lv2<2){k.fillStyle=lv2===0?'#fffaf0':FWC[(key/4)|0];k.globalAlpha=lv2===0?.95:.8;k.beginPath();for(i=0;i<ar.length;i+=4)k.rect(ar[i+2]-1.2,ar[i+3]-1.2,2.4,2.4);k.fill()}}
 k.globalAlpha=1;k.globalCompositeOperation='destination-out';k.drawImage(maskFor(),0,0);k.globalCompositeOperation='source-over'}
/* each piece loops on its own fall; where it is depends only on the clock, so nothing is stored and every TV matches */
var PIECES=(function(){var q=rng(1959),a=[];for(var i=0;i<170;i++){var near=q();a.push({x:q(),d:5.2+4.5*q()-near*1.6,o:q(),s:(7+near*9),sw:.6+1.1*q(),am:14+26*q(),ph:q()*6.28,sp:(q()-.5)*7,c:(q()*7)|0,k:i<14})}return a})();
function drawCf(r,qual){
 var c=U.cf,k=c.getContext('2d'),s=c.width/W,t=r/1000,i,by=[[],[],[],[],[],[],[]],any=false;k.setTransform(1,0,0,1,0,0);k.clearRect(0,0,c.width,c.height);
 for(i=0;i<PIECES.length*qual;i++){var p=PIECES[i],t0=p.o*p.d,n=Math.floor((t-t0)/p.d);if(t<t0||n<0)continue;var born=t0+n*p.d;if(born>(p.k?585:88))continue;
  var u=(t-born)/p.d,x=((p.x+n*.381)%1)*W+Math.sin(t*p.sw+p.ph)*p.am,y=-20+u*(H+40),tw=Math.abs(Math.cos(t*p.sp+p.ph));by[p.c].push(x*s,y*s,p.s*s,Math.max(.9,p.s*.62*tw*s),p.ph+t*p.sp*.35);any=true}
 for(i=0;i<7;i++){var b=by[i];if(!b.length)continue;k.fillStyle=COL[i];k.beginPath();for(var j=0;j<b.length;j+=5){var cs=Math.cos(b[j+4]),sn=Math.sin(b[j+4]),ax=cs*b[j+2]/2,ay=sn*b[j+2]/2,bx=-sn*b[j+3]/2,bb=cs*b[j+3]/2,X=b[j],Y=b[j+1];
   k.moveTo(X-ax-bx,Y-ay-bb);k.lineTo(X+ax-bx,Y+ay-bb);k.lineTo(X+ax+bx,Y+ay+bb);k.lineTo(X-ax+bx,Y-ay+bb);k.closePath()}k.fill()}
 return any}
var raf=0,lastF=0,qual=1,slow=0,frames2=0,cost=0;
function startFx(){if(!raf){lastF=0;raf=requestAnimationFrame(fxFrame)}}
function fxFrame(ms){raf=0;if(!U)return;var r=rel();if(!within(r,-1500,10*MIN+6000))return;raf=requestAnimationFrame(fxFrame);
 if(document.hidden)return;var gap=ms-lastF;if(lastF&&gap<38)return;
 /* a slow TV draws fewer sparks instead of stuttering */
 if(lastF){slow=slow*.95+gap*.05;if(slow>95&&qual>.45&&frames2>40){qual=Math.max(.45,qual-.15);frames2=0}}frames2++;lastF=ms;
 try{var a=performance.now();drawFw(r,qual);drawCf(r,qual);cost=cost*.95+(performance.now()-a)*.05}catch(e){console.error('nye fx',e)}}

/* ---------- keep the falling snow in the sky while the view is tilted ---------- */
var D0=domDraw;domDraw=function(t,n){D0(t,n);if(!U||!U.up||T()<U.swap)return;
 for(var i=0;i<domFlakes.length;i++){var f=flakes[i],y=p(f.y+t*f.v,H);if(y<H-C)continue;var x=p(f.x+t*(6+f.depth*9)+Math.sin(t*.46+i*.2)*10,W);domFlakes[i].style.transform='translate('+x+'px,'+(y-H)+'px)'}};

/* ---------- Auld Lang Syne ---------- */
/* big-band "Auld Lang Syne New Year's Eve", Les Deux Love Orchestra, public domain (Wikimedia Commons), 129.8 s; louder than the carols, so it plays at .3 of their level.
   It plays through the street's own player, which is the one the TV's first tap unlocked. */
var AF=encodeURIComponent("Auld_Lang_Syne_New_Year's_Eve.ogg"),ALS='https://upload.wikimedia.org/wikipedia/commons/transcoded/a/ae/'+AF+'/'+AF+'.mp3',LEN=129.6,mine=false,failed=false,pre=null,want=-1;
function au(){return window.gafMusic}
function music(r){
 var a=au();if(!a||!window.gafMusicSync)return;
 if(within(r,-2*MIN,0)&&!pre&&!failed){try{pre=new Audio();pre.preload='auto';pre.src=ALS}catch(e){}} /* fetch it ahead of time */
 var on=within(r,0,LEN*1000)&&!failed;
 if(on&&!mine&&canPlay()){mine=true;window.gafMusicHold=true;want=r/1000;try{a.playbackRate=1}catch(e){}a.volume=.4*.3;a.src=ALS;play()}
 else if(on&&mine){if(!canPlay())return;if(a.paused&&!a.ended)play();else if(a.readyState>=2&&Math.abs(r/1000-a.currentTime)>1.5&&!a.ended){try{a.currentTime=r/1000}catch(e){}}}
 else if(!on&&mine)release();
 if(r>10e3&&pre)pre=null}
function canPlay(){return !document.hidden&&(!window.gafMusicOK||window.gafMusicOK())} /* never over another app */
function play(){if(!canPlay())return;var a=au(),q=a.play();if(q&&q.catch)q.catch(function(){})}
function release(){mine=false;window.gafMusicHold=false;window.gafMusicSync()}
if(au()){au().addEventListener('loadedmetadata',function(){if(mine&&want>=0){want=-1;var r=rel()/1000;if(r>.6)try{au().currentTime=r}catch(e){}}});
 au().addEventListener('error',function(){if(mine){failed=true;release()}});
 ['click','keydown','touchstart'].forEach(function(e){window.addEventListener(e,function(){if(mine&&au().paused)play()},true)})}

window.addEventListener('hashchange',function(){if(!/nye=/i.test(location.hash))return;readHash();PRE={};if(U)teardown();if(mine)release();failed=false;sec()});
window.mainStreetNye={rel:rel,state:function(){return{sec:rel()/1000,year:year,walk:walkAt(Math.floor(rel()/1000)),next:nextTurn(Math.floor(rel()/1000)),ready:Object.keys(PRE).map(function(k){return k+(PRE[k].done?' ready':' loading')}),veil:!!veil,up:U&&U.up,quality:qual,drawMs:cost,frameMs:slow,song:mine}},jump:function(s){location.hash='nye='+s}};
tick();
})();
