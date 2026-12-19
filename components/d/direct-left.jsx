import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/ngl5y4-oh.css';
import '../../css/v/varj5fbwe.css';
import '../../css/b/b24i7-fzg.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/y/yvnkuyh_e.css';
import '../../css/g/gp1fsgbay.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGwZc5pckR" x1="0" x2="0" y1="0" y2="1"><stop class="ngl5y4-oh"/><stop offset="1" class="varj5fbwe"/></linearGradient><linearGradient id="SVGTxkKwctx" x1="0" x2="0" y1="0" y2="1"><stop class="varj5fbwe"/><stop offset="1" class="b24i7-fzg"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGeASHsbpe"><use href="#SVG1l4m5bng"/></clipPath><clipPath id="SVGXX57jcSn"><use href="#SVGJ26Azdxh"/></clipPath><path id="SVG1l4m5bng" class="yvnkuyh_e"/><path id="SVGJ26Azdxh" class="gp1fsgbay"/></defs><g class="fmi-accent"><use href="#SVG1l4m5bng" transform="translate(0 .9)" class="l07gnfuxz"/><use fill="url(#SVGTxkKwctx)" href="#SVG1l4m5bng"/><g clip-path="url(#SVGeASHsbpe)"><use stroke="url(#SVGVEkIfdet)" href="#SVG1l4m5bng" class="r7j9bcbay"/></g></g><g class="fmi-body"><use href="#SVGJ26Azdxh" transform="translate(0 .9)" class="l07gnfuxz"/><use fill="url(#SVGwZc5pckR)" href="#SVGJ26Azdxh"/><g clip-path="url(#SVGXX57jcSn)"><use stroke="url(#SVGVEkIfdet)" href="#SVGJ26Azdxh" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:direct-left",
	});
}

export default Component;
