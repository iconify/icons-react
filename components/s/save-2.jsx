import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/rxu3h85bh.css';
import '../../css/i/i0wn71bkn.css';
import '../../css/x/x2bl8tbmi.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/u/ui-wq0bgj.css';
import '../../css/a/a8835xb0o.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG10eageIY" x1="0" x2="0" y1="0" y2="1"><stop class="rxu3h85bh"/><stop offset="1" class="i0wn71bkn"/></linearGradient><linearGradient id="SVGoxPNudSk" x1="0" x2="0" y1="0" y2="1"><stop class="i0wn71bkn"/><stop offset="1" class="x2bl8tbmi"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGIA5U4n3y"><use href="#SVG3AKA6dRX"/></clipPath><clipPath id="SVGZoGE8bBL"><use href="#SVG81f9JdCt"/></clipPath><path id="SVG3AKA6dRX" class="ui-wq0bgj"/><path id="SVG81f9JdCt" class="a8835xb0o"/></defs><g class="fmi-body"><use href="#SVG3AKA6dRX" transform="translate(0 .9)" class="x739pfb2i"/><use fill="url(#SVG10eageIY)" href="#SVG3AKA6dRX"/><g clip-path="url(#SVGIA5U4n3y)"><use stroke="url(#SVGVEkIfdet)" href="#SVG3AKA6dRX" class="r7j9bcbay"/></g></g><g class="fmi-accent"><use href="#SVG81f9JdCt" transform="translate(0 .9)" class="x739pfb2i"/><use fill="url(#SVGoxPNudSk)" href="#SVG81f9JdCt"/><g clip-path="url(#SVGZoGE8bBL)"><use stroke="url(#SVGVEkIfdet)" href="#SVG81f9JdCt" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:save-2",
	});
}

export default Component;
