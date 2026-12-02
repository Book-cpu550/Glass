const {test}=require('node:test'),assert=require('node:assert/strict'),katex=require('katex'),symbols=require('../math-symbols.js');
test('course symbol catalog renders every template and spans algebra through vector calculus and differential equations',()=>{
 const names=new Set();
 for(const {label,latex,group} of symbols.entries){
  assert.ok(label&&group);assert.ok(!names.has(label),'Duplicate symbol name: '+label);names.add(label);
  assert.doesNotThrow(()=>katex.renderToString(latex.replace(/#(?:0|\?)/g,'{\\square}'),{throwOnError:true}),label);
 }
 for(const name of ['Less than or equal','Piecewise function','Natural logarithm','Inverse tangent','Conditional probability','Left-hand limit','Leibniz derivative','Taylor series','Mixed partial derivative','Jacobian determinant','Double integral','Triple integral','Surface flux integral','Laplacian','Laplace transform','Eigenvalue equation'])assert.ok(names.has(name),name);
});
