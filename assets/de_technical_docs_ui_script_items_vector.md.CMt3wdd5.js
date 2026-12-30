import{_ as n,o as s,c as a,a4 as t}from"./chunks/framework.BVjSAvlA.js";const u=JSON.parse('{"title":"Vektor","description":"","frontmatter":{"layout":"doc","outline":2},"headers":[],"relativePath":"de/technical_docs/ui_script_items/vector.md","filePath":"de/technical_docs/ui_script_items/vector.md","related":["/technical_docs/ui_script_items/math_functions_items/array_functions","/technical_docs/ui_script_items/math_functions_items/rotation_and_coordinate_conversion","/technical_docs/ui_script_items/variable_types_and_declaration"]}'),r={name:"de/technical_docs/ui_script_items/vector.md"};function i(p,e,l,c,o,d){return s(),a("div",null,[...e[0]||(e[0]=[t(`<h1 id="vektor" tabindex="-1">Vektor <a class="header-anchor" href="#vektor" aria-label="Permalink to &quot;Vektor&quot;">​</a></h1><p>Ein Vektor ist ein dynamisch zugewiesener Variablentyp, also ein Array ohne festgelegte Länge.<br></p><p>In Sprachen wie C++ werden Vektoren häufig in der Form vector&lt;float&gt; oder vector&lt;string&gt; deklariert.<br> Das Skriptsystem von Rainbow Robotics unterstützt Zahlenvektoren und String-Vektoren; nach C++-Standard entsprechen sie vector&lt;float&gt; und vector&lt;string&gt;.</p><h2 id="_1-zahlenvektor" tabindex="-1"><span class="ignore-header">1. </span>Zahlenvektor <a class="header-anchor" href="#_1-zahlenvektor" aria-label="Permalink to &quot;1. Zahlenvektor&quot;">​</a></h2><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span># Zur Deklaration wird der Deklarator vec verwendet.</span></span>
<span class="line"><span>vec hello_world</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Die Initialisierung ist gleichzeitig mit der Deklaration möglich.</span></span>
<span class="line"><span>vec hello_world = {10, 20, 30}</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Die Länge des Vektors erhalten Sie mit der Funktion vec_length (oder vec_leng).</span></span>
<span class="line"><span># Eingabeargument der Funktion ist dabei der Name des Vektors.</span></span>
<span class="line"><span>var num = vec_length( hello_world)</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Um einem Vektor ein Element hinzuzufügen, verwenden Sie die Funktion vec_push (oder vec_push_back, vec_add).</span></span>
<span class="line"><span># Eingabeargumente der Funktion sind dabei der Name des Vektors und die hinzuzufügende Zahl.</span></span>
<span class="line"><span>vec_push( hello_world, 40)</span></span>
<span class="line"><span>vec_push( hello_world, 50)</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Mit der Funktion vec_clear (oder vec_clr) kann der Vektor geleert werden.</span></span>
<span class="line"><span># Eingabeargument der Funktion ist dabei der Name des Vektors.</span></span>
<span class="line"><span>vec_clear(hello_world)</span></span>
<span class="line"><span></span></span>
<span class="line"><span># Um auf den im Vektor gespeicherten Wert zuzugreifen, verwenden Sie die Funktion vec_at.</span></span>
<span class="line"><span># Eingabeparameter der Funktion sind dabei der Name des Vektors und der gewünschte Index.</span></span>
<span class="line"><span># Der Zugriff über den Index ist auch mit dem Operator [] möglich.</span></span>
<span class="line"><span>var value = vec_at(hello_world, 2)</span></span>
<span class="line"><span>var value = hello_world[2]</span></span></code></pre></div><p>Beispiel:</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>vec mung = {10, 20}             # Vektor deklarieren. Name = mung, Anfangswerte sind 10 und 20</span></span>
<span class="line"><span>var my_num = vec_length(mung)   # my_num = 2 (Länge des Vektors)</span></span>
<span class="line"><span>vec_push( mung, 30)             # Die Zahl 30 am Ende des Vektors mung hinzufügen</span></span>
<span class="line"><span>vec_push( mung, 40)             # Die Zahl 40 am Ende des Vektors mung hinzufügen</span></span>
<span class="line"><span>var my_num = vec_length(mung)   # my_num = 4 (Länge des Vektors)</span></span>
<span class="line"><span>var a = vec_at(mung, 1)         # a = 20 (Wert an Index 1 des Vektors mung)</span></span>
<span class="line"><span>var b = mung[3]                 # b = 40 (Wert an Index 3 des Vektors mung)</span></span>
<span class="line"><span>vec_clear(mung)                 # den Vektor mung leeren</span></span>
<span class="line"><span>var my_num = vec_length(mung)   # my_num = 0 (Länge des Vektors)</span></span></code></pre></div><h2 id="_2-string-vektor" tabindex="-1"><span class="ignore-header">2. </span>String-Vektor <a class="header-anchor" href="#_2-string-vektor" aria-label="Permalink to &quot;2. String-Vektor&quot;">​</a></h2><p>Bei String-Vektoren werden die Funktionen genauso verwendet wie bei Zahlenvektoren.<br></p><p>Wegen des begrenzten Systemspeichers können für String-Vektoren jedoch nur vordefinierte Namen verwendet werden.<br> Im System sind wie unten gezeigt 10 String-Vektoren definiert. Sie können die String-Vektoren mit den folgenden Namen ohne eigene Deklaration direkt verwenden.<br></p><p>Vordefinierte String-Vektoren : <strong>str_vec_0, str_vec_1, … , str_vec_9</strong><br></p><p>Für die Vektoren werden dieselben Funktionen verwendet wie für die im vorherigen Kapitel vorgestellten Zahlenvektoren.</p><p>Beispiel:</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>vec_push(str_vec_3, “hello”)        # „hello“ zum String-Vektor „str_vec_3“ hinzufügen</span></span>
<span class="line"><span>vec_push(str_vec_3, “world”)        # „world“ zum String-Vektor „str_vec_3“ hinzufügen</span></span>
<span class="line"><span>var my_num = vec_length(str_vec_3)  # my_num = 2 (Länge des Vektors)</span></span>
<span class="line"><span>vec_push(str_vec_3, “aa”)           # „aa“ zum String-Vektor „str_vec_3“ hinzufügen</span></span>
<span class="line"><span>vec_push(str_vec_3, “bb”)           # „bb“ zum String-Vektor „str_vec_3“ hinzufügen</span></span>
<span class="line"><span>var my_num = vec_length(str_vec_3)  # my_num = 4 (Länge des Vektors)</span></span>
<span class="line"><span>str sa = vec_at(str_vec_3, 1)       # „world“ (Index 1 des Vektors str_vec_3) wird in „sa“ gespeichert.</span></span>
<span class="line"><span>str sb = str_vec_3[3]               # „bb“ (Index 3 des Vektors str_vec_3) wird in „sb“ gespeichert.</span></span>
<span class="line"><span>vec_clear(str_vec_3)                # den String-Vektor „str_vec_3“ leeren</span></span>
<span class="line"><span>var my_num = vec_length(str_vec_3)  # my_num = 0 (Länge des Vektors)</span></span></code></pre></div>`,14)])])}const g=n(r,[["render",i]]);export{u as __pageData,g as default};
