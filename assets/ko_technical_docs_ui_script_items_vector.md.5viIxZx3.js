import{_ as a,o as n,c as p,a4 as e}from"./chunks/framework.BVjSAvlA.js";const u=JSON.parse('{"title":"벡터 (VECTOR)","description":"","frontmatter":{"layout":"doc","outline":2},"headers":[],"relativePath":"ko/technical_docs/ui_script_items/vector.md","filePath":"ko/technical_docs/ui_script_items/vector.md","related":["/technical_docs/ui_script_items/math_functions_items/array_functions","/technical_docs/ui_script_items/math_functions_items/rotation_and_coordinate_conversion","/technical_docs/ui_script_items/variable_types_and_declaration"]}'),l={name:"ko/technical_docs/ui_script_items/vector.md"};function c(t,s,i,_,r,o){return n(),p("div",null,[...s[0]||(s[0]=[e(`<h1 id="벡터-vector" tabindex="-1">벡터 (VECTOR) <a class="header-anchor" href="#벡터-vector" aria-label="Permalink to &quot;벡터 (VECTOR)&quot;">​</a></h1><p>벡터 란, 동적 할당되는 변수 형태를 지칭합니다. 길이가 지정되지 않은 배열의 형태입니다.<br></p><p>흔히, C++와 같은 언어에서 vector&lt;float&gt; 또는 vector&lt;string&gt; 과 같은 형태로 선언됩니다.<br> Rainbow Robotics 의 스크립트 시스템에서는 숫자 벡터와, 문자열 벡터, 두 가지가 지원되며, 각각은 C++ 기준, vector&lt;float&gt;과 vector&lt;string&gt;에 대응됩니다.</p><h2 id="_1-숫자-벡터" tabindex="-1"><span class="ignore-header">1. </span>숫자 벡터 <a class="header-anchor" href="#_1-숫자-벡터" aria-label="Permalink to &quot;1. 숫자 벡터&quot;">​</a></h2><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span># 선언은 vec 이라는 선언자를 사용합니다.</span></span>
<span class="line"><span>vec hello_world</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 선언과 동시에 초기화도 가능합니다.</span></span>
<span class="line"><span>vec hello_world = {10, 20, 30}</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 벡터의 길이는 vec_length (혹은 vec_leng) 함수로 획득 가능합니다.</span></span>
<span class="line"><span># 이때 함수의 입력 인자는 벡터 형태의 변수 명 입니다.</span></span>
<span class="line"><span>var num = vec_length( hello_world)</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 벡터에 인자를 추가하고 자 할 때는 vec_push (혹은 vec_push_back, 혹은 vec_add) 함수를</span></span>
<span class="line"><span>사용합니다.</span></span>
<span class="line"><span># 이때 함수의 입력 인자는 벡터 형태의 변수 명과 추가하고 싶은 숫자 입니다.</span></span>
<span class="line"><span>vec_push( hello_world, 40)</span></span>
<span class="line"><span>vec_push( hello_world, 50)</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 벡터를 비우고 (초기화) 싶을 경우 vec_clear (혹은 vec_clr) 함수를 사용합니다.</span></span>
<span class="line"><span># 이 때 함수의 입력 인자는 벡터 형태의 변수 명 입니다.</span></span>
<span class="line"><span>vec_clear(hello_world)</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 벡터에 저장되어 있는 값을 참조 하고 싶을 경우 vec_at 함수 를 사용합니다.</span></span>
<span class="line"><span># 이 때 함수의 입력 인자는 벡터 형태의 변수 명과, 참조하고 싶은 인덱스 입니다.</span></span>
<span class="line"><span># [] 연산자를 통해서도 인덱스 참조가 가능합니다.</span></span>
<span class="line"><span>var value = vec_at(hello_world, 2)</span></span>
<span class="line"><span>var value = hello_world[2]</span></span></code></pre></div><p>Example :</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>vec mung = {10, 20}             # mung 이라는 이름으로 벡터 선언, 초기값 10 과 20</span></span>
<span class="line"><span>var my_num = vec_length(mung)   # my_num 에는 벡터 길이 2 가 리턴</span></span>
<span class="line"><span>vec_push( mung, 30)             # mung 벡터 가장 뒤에 숫자 30 추가</span></span>
<span class="line"><span>vec_push( mung, 40)             # mung 벡터 가장 뒤에 숫자 40 추가</span></span>
<span class="line"><span>var my_num = vec_length(mung)   # my_num 에는 벡터 길이 4 가 리턴</span></span>
<span class="line"><span>var a = vec_at(mung, 1)         # mung 벡터 인덱스 1 을 참조 하여 a 에는 20 이 리턴</span></span>
<span class="line"><span>var b = mung[3]                 # mung 벡터 인덱스 3 을 참조 하여 b 에는 40 이 리턴</span></span>
<span class="line"><span>vec_clear(mung)                 # mung 벡터 비우기</span></span>
<span class="line"><span>var my_num = vec_length(mung)   # my_num 에는 벡터 길이 0 이 리턴</span></span></code></pre></div><h2 id="_2-문자열-벡터" tabindex="-1"><span class="ignore-header">2. </span>문자열 벡터 <a class="header-anchor" href="#_2-문자열-벡터" aria-label="Permalink to &quot;2. 문자열 벡터&quot;">​</a></h2><p>문자열 벡터의 경우, 숫자 벡터와 함수 사용법은 동일 합니다.<br></p><p>다만, 시스템 메모리 제한 상, 문자열 벡터는 사전에 정의된 이름만 사용 가능합니다.<br> 아래와 같이 10 개의 문자열 벡터가 시스템에 정의되어 있습니다. 사용자는 선언할 필요 없이, 바로 아래의 이름의 문자열 벡터를 사용 가능합니다.<br></p><p>사전 정의된 문자열 벡터 : str_vec_0, str_vec_1, … , str_vec_9<br></p><p>벡터에 관한 사용 함수는, 앞장에 소개된 숫자 벡터와 동일합니다.</p><p>Example :</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>vec_push(str_vec_3, “hello”)        # str_vec_3 벡터 에 “hello” 라는 문자열 추가</span></span>
<span class="line"><span>vec_push(str_vec_3, “world”)        # str_vec_3 벡터 에 “world” 라는 문자열 추가</span></span>
<span class="line"><span>var my_num = vec_length(str_vec_3)  # my_num 에는 벡터 길이 2 가 리턴</span></span>
<span class="line"><span>vec_push(str_vec_3, “aa”)           # str_vec_3 벡터 에 “aa” 라는 문자열 추가</span></span>
<span class="line"><span>vec_push(str_vec_3, “bb”)           # str_vec_3 벡터 에 “bb” 라는 문자열 추가</span></span>
<span class="line"><span>var my_num = vec_length(str_vec_3)  # my_num 에는 벡터 길이 4 가 리턴</span></span>
<span class="line"><span>str sa = vec_at(str_vec_3, 1)       # str_vec_3 벡터 인덱스 1 을 참조 하여 sa 에는 “world”이 리턴</span></span>
<span class="line"><span>str sb = str_vec_3[3]               # str_vec_3 벡터 인덱스 3 을 참조 하여 sb 에는 “bb”이 리턴</span></span>
<span class="line"><span>vec_clear(str_vec_3)                # str_vec_3 벡터 비우기</span></span>
<span class="line"><span>var my_num = vec_length(str_vec_3)  # my_num 에는 벡터 길이 0 가 리턴</span></span></code></pre></div>`,14)])])}const h=a(l,[["render",c]]);export{u as __pageData,h as default};
