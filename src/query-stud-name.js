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
    }
  }

  constructor() {
    super()
    this.dialog = false
  }

  dialogRef = createRef();

  render() {
    return html`     
     <dialog ${ref(this.dialogRef)}>
        <h1>hello</h1>
        <br/>
        <button @click=${() => this.dialog = false}>close</button>
        <div>
          ${this.studDatas?.map(stud => html`<input @change=${this._handleStudSelect} type='checkbox' .value=${stud.no}>${stud.name}</input>`)}
        </div>
     </dialog>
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
    debugger;
  }



  

}

window.customElements.define('query-stud-name', QueryStudName)
