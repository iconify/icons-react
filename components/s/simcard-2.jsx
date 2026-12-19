import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/ngl5y4-oh.css';
import '../../css/v/varj5fbwe.css';
import '../../css/b/b24i7-fzg.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/j/j-w8v-bfx.css';
import '../../css/s/s2fy49jgq.css';
import '../../css/l/l07gnfuxz.css';
import '../../css/r/r7j9bcbay.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGwZc5pckR" x1="0" x2="0" y1="0" y2="1"><stop class="ngl5y4-oh"/><stop offset="1" class="varj5fbwe"/></linearGradient><linearGradient id="SVGTxkKwctx" x1="0" x2="0" y1="0" y2="1"><stop class="varj5fbwe"/><stop offset="1" class="b24i7-fzg"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGffcxM0wa"><use href="#SVGv4cxYb5H"/></clipPath><clipPath id="SVGBG3LvCKg"><use href="#SVGHA5Zscaq"/></clipPath><path id="SVGv4cxYb5H" class="j-w8v-bfx"/><path id="SVGHA5Zscaq" class="s2fy49jgq"/></defs><g class="fmi-body"><use href="#SVGv4cxYb5H" transform="translate(0 .9)" class="l07gnfuxz"/><use fill="url(#SVGwZc5pckR)" href="#SVGv4cxYb5H"/><g clip-path="url(#SVGffcxM0wa)"><use stroke="url(#SVGVEkIfdet)" href="#SVGv4cxYb5H" class="r7j9bcbay"/></g></g><g class="fmi-accent"><use href="#SVGHA5Zscaq" transform="translate(0 .9)" class="l07gnfuxz"/><use fill="url(#SVGTxkKwctx)" href="#SVGHA5Zscaq"/><g clip-path="url(#SVGBG3LvCKg)"><use stroke="url(#SVGVEkIfdet)" href="#SVGHA5Zscaq" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:simcard-2",
	});
}

export default Component;
