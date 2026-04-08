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
      //selectStuds: { type: Array },
      selectStudNo:{ type: String,state:true },
      _inputKeyword: { type: String },
      _timerId:{ type: Number,state:true },
      _isComposing:{ type: Boolean,state:true },
      loading: { type: Boolean }
    }
  }

  constructor() {
    super()
    this.dialog = false
    this.studDatas = [];
    this.selectStudNo = null;
    this._inputKeyword = '';
    this._timerId = null;
    this._isComposing = false;
    this.loading = false;
  }

  dialogRef = createRef();

  render() {
    return html`     
     <dialog ${ref(this.dialogRef)}>
        <input style='padding:5px;margin-bottom:5px'
          @compositionstart=${() => this._isComposing = true}
          @compositionend=${e => {this._isComposing = false;this._handleSearch(e.target.value)}}
          @input=${e => {!this._isComposing && this._handleSearch(e.target.value)}} type='text' placeholder='輸入學生姓名查詢' />
        
        <div>
          ${this.loading ? html`<div>搜尋中...</div>` : null}
          ${this.studDatas?.map(stud => html`<input @change=${this._handleStudSelect} type='radio' name="t1" .value=${stud.no}>${stud.name}</input>`)}
        </div>        
        <div>
          <button @click=${this._handleConfirm} ?disabled=${this.selectStudNo == null ? true:false}>確定</button>
          <button @click=${() => this.dialog = false}>關閉</button>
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
    // this.selectStuds = e.target.checked 
    //                   ? [...this.selectStuds,this.studDatas.find(stud => stud.no === e.target.value)] 
    //                   : this.selectStuds.filter(stud => stud.no !== e.target.value);
    this.selectStudNo = e.target.checked ? e.target.value : null;
  }

  _selectStudsNames(){
    //return this.selectStuds.map(stud => stud.name.trim()).join(',');
  }

  _selectStudsNos(){
    //return this.selectStuds.map(stud => stud.no.trim()).join(',');
  }

  _handleSearch(searchName){
    if(searchName.length >= 2){
      if(this._timerId){
        clearTimeout(this._timerId);
      }
      this._timerId = setTimeout(() => {
        this.studDatas = [];
        this.selectStudNo = null;
        this.loading = true;
        this.dispatchEvent(
            new CustomEvent("search", { detail: searchName, bubbles: true, composed: true })
        )        
      },800);
    }        
  }

  _handleConfirm(){
    this.dialog = false;
    this.dispatchEvent(
          new CustomEvent("confirm", { detail: this.selectStudNo , bubbles: true, composed: true })
    )
  }



  

}

window.customElements.define('query-stud-name', QueryStudName)
