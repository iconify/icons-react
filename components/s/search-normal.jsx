import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/rxu3h85bh.css';
import '../../css/i/i0wn71bkn.css';
import '../../css/x/x2bl8tbmi.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/e/e6lxebyiq.css';
import '../../css/j/jud_pkbyg.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG10eageIY" x1="0" x2="0" y1="0" y2="1"><stop class="rxu3h85bh"/><stop offset="1" class="i0wn71bkn"/></linearGradient><linearGradient id="SVGoxPNudSk" x1="0" x2="0" y1="0" y2="1"><stop class="i0wn71bkn"/><stop offset="1" class="x2bl8tbmi"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGdDwEndTB"><use href="#SVGYKD0PcuB"/></clipPath><clipPath id="SVGYL7zWLhB"><use href="#SVGOy87Dsqj"/></clipPath><path id="SVGYKD0PcuB" class="e6lxebyiq"/><path id="SVGOy87Dsqj" class="jud_pkbyg"/></defs><g class="fmi-body"><use href="#SVGYKD0PcuB" transform="translate(0 .9)" class="x739pfb2i"/><use fill="url(#SVG10eageIY)" href="#SVGYKD0PcuB"/><g clip-path="url(#SVGdDwEndTB)"><use stroke="url(#SVGVEkIfdet)" href="#SVGYKD0PcuB" class="r7j9bcbay"/></g></g><g class="fmi-accent"><use href="#SVGOy87Dsqj" transform="translate(0 .9)" class="x739pfb2i"/><use fill="url(#SVGoxPNudSk)" href="#SVGOy87Dsqj"/><g clip-path="url(#SVGYL7zWLhB)"><use stroke="url(#SVGVEkIfdet)" href="#SVGOy87Dsqj" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:search-normal",
	});
}

export default Component;
