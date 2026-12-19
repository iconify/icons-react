import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/rxu3h85bh.css';
import '../../css/i/i0wn71bkn.css';
import '../../css/x/x2bl8tbmi.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/g/g5gjscb9s.css';
import '../../css/s/sptai_g7r.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG10eageIY" x1="0" x2="0" y1="0" y2="1"><stop class="rxu3h85bh"/><stop offset="1" class="i0wn71bkn"/></linearGradient><linearGradient id="SVGoxPNudSk" x1="0" x2="0" y1="0" y2="1"><stop class="i0wn71bkn"/><stop offset="1" class="x2bl8tbmi"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGXK0EA3tJ"><use href="#SVG4MvGEbSz"/></clipPath><clipPath id="SVGzuk7VbTt"><use href="#SVG8xlXTdhq"/></clipPath><path id="SVG4MvGEbSz" class="g5gjscb9s"/><path id="SVG8xlXTdhq" class="sptai_g7r"/></defs><g class="fmi-accent"><use href="#SVG4MvGEbSz" transform="translate(0 .9)" class="x739pfb2i"/><use fill="url(#SVGoxPNudSk)" href="#SVG4MvGEbSz"/><g clip-path="url(#SVGXK0EA3tJ)"><use stroke="url(#SVGVEkIfdet)" href="#SVG4MvGEbSz" class="r7j9bcbay"/></g></g><g class="fmi-body"><use href="#SVG8xlXTdhq" transform="translate(0 .9)" class="x739pfb2i"/><use fill="url(#SVG10eageIY)" href="#SVG8xlXTdhq"/><g clip-path="url(#SVGzuk7VbTt)"><use stroke="url(#SVGVEkIfdet)" href="#SVG8xlXTdhq" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:direct-up",
	});
}

export default Component;
