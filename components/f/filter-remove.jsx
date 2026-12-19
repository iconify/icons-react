import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/ngl5y4-oh.css';
import '../../css/v/varj5fbwe.css';
import '../../css/b/b24i7-fzg.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/n/nudryc4gl.css';
import '../../css/g/gg8vlnblt.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGwZc5pckR" x1="0" x2="0" y1="0" y2="1"><stop class="ngl5y4-oh"/><stop offset="1" class="varj5fbwe"/></linearGradient><linearGradient id="SVGTxkKwctx" x1="0" x2="0" y1="0" y2="1"><stop class="varj5fbwe"/><stop offset="1" class="b24i7-fzg"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGIM82ecTj"><use href="#SVGtAypxqoa"/></clipPath><clipPath id="SVGV8sFJ1oj"><use href="#SVG6ndeSd8c"/></clipPath><path id="SVGtAypxqoa" class="nudryc4gl"/><path id="SVG6ndeSd8c" class="gg8vlnblt"/></defs><g class="fmi-body"><use href="#SVGtAypxqoa" transform="translate(0 .9)" class="l07gnfuxz"/><use fill="url(#SVGwZc5pckR)" href="#SVGtAypxqoa"/><g clip-path="url(#SVGIM82ecTj)"><use stroke="url(#SVGVEkIfdet)" href="#SVGtAypxqoa" class="r7j9bcbay"/></g></g><g class="fmi-accent"><use href="#SVG6ndeSd8c" transform="translate(0 .9)" class="l07gnfuxz"/><use fill="url(#SVGTxkKwctx)" href="#SVG6ndeSd8c"/><g clip-path="url(#SVGV8sFJ1oj)"><use stroke="url(#SVGVEkIfdet)" href="#SVG6ndeSd8c" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:filter-remove",
	});
}

export default Component;
