import { LitElement, css, html } from 'lit'
import {ref,createRef} from 'lit/directives/ref.js';
import litLogo from './assets/lit.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'

/**
 * An example element.
 *
 * @slot - This element has a slot
 * @csspart button - The button
 */
export class QueryStudName extends LitElement {
  static get properties() {
    return {     
      dialog: { type: Boolean },
      studDatas: { type: Array },
      selectStuds: { type: Array },
      _inputKeyword: { type: String },
    }
  }

  constructor() {
    super()
    this.dialog = false
    this.studDatas = [];
    this.selectStuds = [];
    this._inputKeyword = '';
  }

  dialogRef = createRef();

  render() {
    return html`     
     <dialog ${ref(this.dialogRef)}>
        <input style='padding:5px;margin-bottom:5px'  @input=${e => this._inputKeyword = e.target.value} type='text' placeholder='輸入學生姓名' />
        <div>
          <button @click=${this._handleConfirm}>確定</button>
          <button @click=${() => this.dialog = false}>關閉</button>
        </div>
        <div>
          ${this.studDatas?.map(stud => html`<input @change=${this._handleStudSelect} type='checkbox' .value=${stud.no}>${stud.name}</input>`)}
        </div>
     </dialog>
     ${this.selectStuds?.map(stud => html`<div>${stud.no}</div>`)}
    `
  }

  updated(changedProperties) {    
    if (changedProperties.has('dialog')) {
      if(this.dialog)
        this.dialogRef.value.showModal();
      else
        this.dialogRef.value.close();
    }
  }

  _handleStudSelect(e) {
    this.selectStuds = e.target.checked 
                      ? [...this.selectStuds,this.studDatas.find(stud => stud.no === e.target.value)] 
                      : this.selectStuds.filter(stud => stud.no !== e.target.value);
  }

  _selectStudsNames(){
    return this.selectStuds.map(stud => stud.name.trim()).join(',');
  }

  _selectStudsNos(){
    return this.selectStuds.map(stud => stud.no.trim()).join(',');
  }

  _handleConfirm(){
    this.dialog = false;
    this.dispatchEvent(
          new CustomEvent("confirm", { detail: {data:[...this.selectStuds],names:this._selectStudsNames(),nos:this._selectStudsNos()}, bubbles: true, composed: true })
    )
  }



  

}

window.customElements.define('query-stud-name', QueryStudName)
