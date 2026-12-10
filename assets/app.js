const {useState,useRef}=React;
const h=React.createElement;
// Q2
function ToggleButton(){
 const [color,setColor]=useState('red');
 return h('button',{type:'button',className:'toggle',style:{backgroundColor:color},onClick:()=>setColor(previous=>previous==='red'?'green':'red')},color==='red'?'Red':'Green',' — click to toggle');
}
// Q3
function WelcomeMessage({name='Guest'}){return h('p',{className:'message'},'Hello, ',name,'!');}
// Q4
function ChildComponent({message}){return h('p',{className:'message'},message);}
function ParentComponent(){return h(ChildComponent,{message:'This message was passed from the parent component.'});}
// Q5
function ShoppingList(){
 const [items,setItems]=useState([]),[newItem,setNewItem]=useState('');
 const nextId=useRef(1);
 function addItem(event){event.preventDefault();const name=newItem.trim();if(!name)return;const item={id:nextId.current++,name};setItems(previous=>[...previous,item]);setNewItem('');}
 function deleteItem(id){setItems(previous=>previous.filter(item=>item.id!==id));}
 return h('div',null,
 h('form',{onSubmit:addItem,className:'shopping-form'},h('label',{htmlFor:'new-item'},'Shopping item'),
 h('div',{className:'controls'},h('input',{id:'new-item',value:newItem,placeholder:'e.g. Milk',onChange:event=>setNewItem(event.target.value),maxLength:100}),h('button',{type:'submit',className:'primary',disabled:!newItem.trim()},'Add item'))),
 h('p',{className:'status','aria-live':'polite'},items.length===0?'Your shopping list is empty.':items.length+' item'+(items.length===1?'':'s')+' in your list.'),
 h('ul',{className:'shopping-list','aria-label':'Shopping list'},items.map(item=>h('li',{key:item.id},h('span',null,item.name),h('button',{type:'button',className:'delete','aria-label':'Delete '+item.name,onClick:()=>deleteItem(item.id)},'Delete')))));
}
function Exercise({number,title,description,children}){return h('section',{className:'exercise exercise-'+number,'aria-labelledby':'question-'+number},h('div',{className:'exercise-heading'},h('span',{className:'number'},'Q',number),h('h2',{id:'question-'+number},title)),h('p',{className:'description'},description),h('div',{className:'demo'},children));}
// Q1
function App(){
 const [count,setCount]=useState(0);
 return h(React.Fragment,null,
 h('header',{className:'header'},h('div',{className:'header-inner'},h('p',{className:'eyebrow'},'Bahria University · Lahore Campus'),h('h1',null,'React Assignment 04'),h('p',{className:'subtitle'},'Web Systems & Technologies'),h('div',{className:'student'},h('span',null,h('strong',null,'Jawad Ahmed')),h('span',null,'BSIT 4-A'),h('span',null,'Department of Computer Science')))),
 h('main',{className:'main'},h('div',{className:'intro'},h('h2',null,'State & props'),h('p',null,'Five interactive exercises demonstrating React fundamentals.')),
 h('div',{className:'grid'},
 h(Exercise,{number:1,title:'Counter application',description:'Increment or decrement a value held in App state.'},h('output',{className:'count','aria-live':'polite','aria-label':'Counter value'},count),h('div',{className:'controls counter-controls'},h('button',{type:'button',onClick:()=>setCount(previous=>previous-1)},'− Decrement'),h('button',{type:'button',className:'primary',onClick:()=>setCount(previous=>previous+1)},'+ Increment'))),
 h(Exercise,{number:2,title:'Toggle button',description:'Switch the button background between red and green with useState.'},h(ToggleButton)),
 h(Exercise,{number:3,title:'Welcome message',description:'Render a name prop and demonstrate the default value when it is omitted.'},h('span',{className:'example-label'},'With name prop'),h(WelcomeMessage,{name:'Jawad Ahmed'}),h('span',{className:'example-label'},'Without name prop'),h(WelcomeMessage)),
 h(Exercise,{number:4,title:'Parent and child',description:'Pass a string from ParentComponent to ChildComponent using props.'},h('div',{className:'flow'},h('span',null,'ParentComponent'),h('span',{'aria-hidden':'true'},'→'),h('span',null,'ChildComponent')),h(ParentComponent)),
 h(Exercise,{number:5,title:'Shopping list',description:'Add and delete shopping items stored in an array in state.'},h(ShoppingList)))),
 h('footer',null,'Jawad Ahmed · BSIT 4-A · Assignment 4'));
}
ReactDOM.createRoot(document.getElementById('root')).render(h(App));
