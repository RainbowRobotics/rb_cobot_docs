import{_ as s,o as n,c as a,a4 as t}from"./chunks/framework.BVjSAvlA.js";const _=JSON.parse('{"title":"Vector","description":"","frontmatter":{"layout":"doc","outline":2},"headers":[],"relativePath":"es/technical_docs/ui_script_items/vector.md","filePath":"es/technical_docs/ui_script_items/vector.md","related":["/technical_docs/ui_script_items/math_functions_items/array_functions","/technical_docs/ui_script_items/math_functions_items/rotation_and_coordinate_conversion","/technical_docs/ui_script_items/variable_types_and_declaration"]}'),c={name:"es/technical_docs/ui_script_items/vector.md"};function o(p,e,r,l,i,d){return n(),a("div",null,[...e[0]||(e[0]=[t(`<h1 id="vector" tabindex="-1">Vector <a class="header-anchor" href="#vector" aria-label="Permalink to &quot;Vector&quot;">​</a></h1><p>Un vector es un tipo de variable con asignación dinámica: una matriz de longitud no especificada.<br></p><p>En lenguajes como C++ suelen declararse como vector&lt;float&gt; o vector&lt;string&gt;.<br> El sistema de script de Rainbow Robotics admite vectores numéricos y vectores de cadenas, que corresponden a vector&lt;float&gt; y vector&lt;string&gt; del estándar C++.</p><h2 id="_1-vector-numerico" tabindex="-1"><span class="ignore-header">1. </span>Vector numérico <a class="header-anchor" href="#_1-vector-numerico" aria-label="Permalink to &quot;1. Vector numérico&quot;">​</a></h2><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span># The declaration uses the declarator vec.</span></span>
<span class="line"><span>vec hello_world</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Initialization is possible at the same time as declaration.</span></span>
<span class="line"><span>vec hello_world = {10, 20, 30}</span></span>
<span class="line"><span></span></span>
<span class="line"><span># The length of the vector can be obtained with the vec_length (or vec_leng) function.</span></span>
<span class="line"><span># In this case, the input argument of the function is the name of the vector.</span></span>
<span class="line"><span>var num = vec_length( hello_world)</span></span>
<span class="line"><span></span></span>
<span class="line"><span># To add an argument to a vector, use the vec_push (or vec_push_back, or vec_add) function.</span></span>
<span class="line"><span># In this case, the input argument of the function is the name of vector and the number to be added.</span></span>
<span class="line"><span>vec_push( hello_world, 40)</span></span>
<span class="line"><span>vec_push( hello_world, 50)</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Vector can be cleared through the vec_clear (or vec_clr) function.</span></span>
<span class="line"><span># In this case, the input argument of the function is the name of the vector.</span></span>
<span class="line"><span>vec_clear(hello_world)</span></span>
<span class="line"><span></span></span>
<span class="line"><span># If you want to refer to the value stored in the vector, use the vec_at function.</span></span>
<span class="line"><span># In this case, the input parameters of the function are the name of the vector and the index to be referenced.</span></span>
<span class="line"><span># Index references are also possible through the [] operator.</span></span>
<span class="line"><span>var value = vec_at(hello_world, 2)</span></span>
<span class="line"><span>var value = hello_world[2]</span></span></code></pre></div><p>Ejemplo:</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>vec mung = {10, 20}             # declare vector. Name = mung, initial values are 10 and 20</span></span>
<span class="line"><span>var my_num = vec_length(mung)   # my_num = 2 (length of the vector)</span></span>
<span class="line"><span>vec_push( mung, 30)             # Add the number 30 to the end of the mung vector</span></span>
<span class="line"><span>vec_push( mung, 40)             # Add the number 40 to the end of the mung vector</span></span>
<span class="line"><span>var my_num = vec_length(mung)   # my_num = 4 (length of the vector)</span></span>
<span class="line"><span>var a = vec_at(mung, 1)         # a = 20 (value saved in the index 1 of the vector mung)</span></span>
<span class="line"><span>var b = mung[3]                 # b = 40 (value saved in the index 3 of the vector mung)</span></span>
<span class="line"><span>vec_clear(mung)                 # clear the vector mung</span></span>
<span class="line"><span>var my_num = vec_length(mung)   # my_num = 0 (length of the vector)</span></span></code></pre></div><h2 id="_2-vector-de-cadenas" tabindex="-1"><span class="ignore-header">2. </span>Vector de cadenas <a class="header-anchor" href="#_2-vector-de-cadenas" aria-label="Permalink to &quot;2. Vector de cadenas&quot;">​</a></h2><p>Las funciones para los vectores de cadenas se utilizan igual que las de los vectores numéricos.<br></p><p>No obstante, debido a las limitaciones de memoria del sistema, en los vectores de cadenas solo pueden utilizarse nombres predefinidos.<br> En el sistema hay definidos 10 vectores de cadenas, como se muestra a continuación. El usuario puede utilizarlos directamente con esos nombres, sin declararlos.<br></p><p>Vectores de cadenas predefinidos: <strong>str_vec_0, str_vec_1, … , str_vec_9</strong><br></p><p>Las funciones de los vectores son las mismas que las de los vectores numéricos descritos en el capítulo anterior.</p><p>Ejemplo:</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>vec_push(str_vec_3, “hello”)        # add “hello” to the string vector ‘str_vec_3’</span></span>
<span class="line"><span>vec_push(str_vec_3, “world”)        # add “world” to the string vector ‘str_vec_3’</span></span>
<span class="line"><span>var my_num = vec_length(str_vec_3)  # my_num = 2 (length of the vector)</span></span>
<span class="line"><span>vec_push(str_vec_3, “aa”)           # add “aa” to the string vector ‘str_vec_3’</span></span>
<span class="line"><span>vec_push(str_vec_3, “bb”)           # add “bb” to the string vector ‘str_vec_3’</span></span>
<span class="line"><span>var my_num = vec_length(str_vec_3)  # my_num = 4 (length of the vector)</span></span>
<span class="line"><span>str sa = vec_at(str_vec_3, 1)       # “world” is stored in ‘sa’ with reference to str_vec_3 vector index 1.</span></span>
<span class="line"><span>str sb = str_vec_3[3]               # “bb” is stored in ‘sb’ with reference to str_vec_3 vector index 3.</span></span>
<span class="line"><span>vec_clear(str_vec_3)                # clear the string vector ‘str_vec_3’</span></span>
<span class="line"><span>var my_num = vec_length(str_vec_3)  # my_num = 0 (length of the vector)</span></span></code></pre></div>`,14)])])}const v=s(c,[["render",o]]);export{_ as __pageData,v as default};
