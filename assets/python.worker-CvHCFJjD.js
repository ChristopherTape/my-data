const e=new URL(`/my-data/${`/modules/labo-python/`.replace(/^\//,``)}`,self.location.origin).href;let t=null;function n(){return t??=(async()=>(await import(
/* @vite-ignore */
`${e}pyodide.mjs`)).loadPyodide({indexURL:e,packageBaseUrl:e}))()}const r=e=>self.postMessage(e);self.onmessage=async e=>{let t=e.data;try{let e=await n();if(t.type===`charger`){r({id:t.id,type:`pret`,version:e.version});return}if(t.type===`preparer`){try{await e.loadPackagesFromImports(t.imports)}catch{}e.setStdout({batched:()=>{}}),e.setStderr({batched:()=>{}}),e.runPython(`
def __pre_import(src):
    import ast, importlib, os
    os.environ.setdefault('MPLBACKEND', 'Agg')
    try:
        arbre = ast.parse(src)
    except SyntaxError:
        return
    noms = []
    for n in ast.walk(arbre):
        if isinstance(n, ast.Import):
            noms += [a.name for a in n.names]
        elif isinstance(n, ast.ImportFrom) and n.module and n.level == 0:
            # from scipy import stats : stats est un sous-module, long à importer.
            noms += [n.module] + [n.module + '.' + a.name for a in n.names if a.name != '*']
    for nom in noms:
        try:
            importlib.import_module(nom)
        except Exception:
            pass
`);let n=e.globals.get(`__pre_import`);n(t.imports),n.destroy?.(),r({id:t.id,type:`prepare`});return}let i=``;e.setStdout({batched:e=>void(i+=`${e}
`)}),e.setStderr({batched:e=>void(i+=`${e}
`)}),await e.runPythonAsync(t.programme),r({id:t.id,type:`resultat`,stdout:i})}catch(e){r({id:t.id,type:`echec`,message:e instanceof Error?e.message:String(e)})}};