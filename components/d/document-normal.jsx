import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/rxu3h85bh.css';
import '../../css/i/i0wn71bkn.css';
import '../../css/x/x2bl8tbmi.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/e/eqv3cfbbf.css';
import '../../css/q/q01io_0oy.css';
import '../../css/x/x739pfb2i.css';
import '../../css/r/r7j9bcbay.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG10eageIY" x1="0" x2="0" y1="0" y2="1"><stop class="rxu3h85bh"/><stop offset="1" class="i0wn71bkn"/></linearGradient><linearGradient id="SVGoxPNudSk" x1="0" x2="0" y1="0" y2="1"><stop class="i0wn71bkn"/><stop offset="1" class="x2bl8tbmi"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGlcXrkbJn"><use href="#SVG7CI9AerU"/></clipPath><clipPath id="SVGltU93Xit"><use href="#SVGvxo4oeqk"/></clipPath><path id="SVG7CI9AerU" class="eqv3cfbbf"/><path id="SVGvxo4oeqk" class="q01io_0oy"/></defs><g class="fmi-body"><use href="#SVG7CI9AerU" transform="translate(0 .9)" class="x739pfb2i"/><use fill="url(#SVG10eageIY)" href="#SVG7CI9AerU"/><g clip-path="url(#SVGlcXrkbJn)"><use stroke="url(#SVGVEkIfdet)" href="#SVG7CI9AerU" class="r7j9bcbay"/></g></g><g class="fmi-accent"><use href="#SVGvxo4oeqk" transform="translate(0 .9)" class="x739pfb2i"/><use fill="url(#SVGoxPNudSk)" href="#SVGvxo4oeqk"/><g clip-path="url(#SVGltU93Xit)"><use stroke="url(#SVGVEkIfdet)" href="#SVGvxo4oeqk" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:document-normal",
	});
}

export default Component;
