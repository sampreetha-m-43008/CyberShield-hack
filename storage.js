/* CyberShield local progress storage. No account credentials or passwords are stored. */
(function(){
  const KEY = "cybershield-progress-v1";
  const defaults = {points:0, quizzes:0, lessons:[], checklist:[]};
  function read(){
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "null");
      if (!saved || typeof saved !== "object") return {...defaults};
      return {points:Number(saved.points)||0, quizzes:Number(saved.quizzes)||0,
        lessons:Array.isArray(saved.lessons)?saved.lessons:[],
        checklist:Array.isArray(saved.checklist)?saved.checklist:[]};
    } catch { return {...defaults}; }
  }
  let state = read();
  function save(){ try { localStorage.setItem(KEY, JSON.stringify(state)); } catch(e) { console.warn("Progress could not be saved", e); } }
  window.CyberStore = {
    get:()=>JSON.parse(JSON.stringify(state)),
    completeLesson(id){if(!state.lessons.includes(id)){state.lessons.push(id);save();}},
    addQuiz(score){state.quizzes++;state.points+=score;save();},
    toggleTask(id,checked){state.checklist=checked?[...new Set([...state.checklist,id])]:state.checklist.filter(x=>x!==id);save();},
    resetTasks(){state.checklist=[];save();}
  };
})();