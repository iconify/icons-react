import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/rxu3h85bh.css';
import '../../css/i/i0wn71bkn.css';
import '../../css/x/x2bl8tbmi.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/r/r2v2tcc-p.css';
import '../../css/r/r5nagx7xo.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG10eageIY" x1="0" x2="0" y1="0" y2="1"><stop class="rxu3h85bh"/><stop offset="1" class="i0wn71bkn"/></linearGradient><linearGradient id="SVGoxPNudSk" x1="0" x2="0" y1="0" y2="1"><stop class="i0wn71bkn"/><stop offset="1" class="x2bl8tbmi"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGJlZoHbsn"><use href="#SVGKFg1DeMf"/></clipPath><clipPath id="SVGvVCN5IAe"><use href="#SVG4yaPmdxT"/></clipPath><path id="SVGKFg1DeMf" class="r2v2tcc-p"/><path id="SVG4yaPmdxT" class="r5nagx7xo"/></defs><g class="fmi-body"><use href="#SVGKFg1DeMf" transform="translate(0 .9)" class="x739pfb2i"/><use fill="url(#SVG10eageIY)" href="#SVGKFg1DeMf"/><g clip-path="url(#SVGJlZoHbsn)"><use stroke="url(#SVGVEkIfdet)" href="#SVGKFg1DeMf" class="r7j9bcbay"/></g></g><g class="fmi-accent"><use href="#SVG4yaPmdxT" transform="translate(0 .9)" class="x739pfb2i"/><use fill="url(#SVGoxPNudSk)" href="#SVG4yaPmdxT"/><g clip-path="url(#SVGvVCN5IAe)"><use stroke="url(#SVGVEkIfdet)" href="#SVG4yaPmdxT" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:huobi-token-ht",
	});
}

export default Component;
