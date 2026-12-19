import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/ngl5y4-oh.css';
import '../../css/v/varj5fbwe.css';
import '../../css/b/b24i7-fzg.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/x/x593s2b1w.css';
import '../../css/z/zk54bniag.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGwZc5pckR" x1="0" x2="0" y1="0" y2="1"><stop class="ngl5y4-oh"/><stop offset="1" class="varj5fbwe"/></linearGradient><linearGradient id="SVGTxkKwctx" x1="0" x2="0" y1="0" y2="1"><stop class="varj5fbwe"/><stop offset="1" class="b24i7-fzg"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGySsEVdNq"><use href="#SVGc5VAiQ9E"/></clipPath><clipPath id="SVGymirIcIx"><use href="#SVGygxtibJB"/></clipPath><path id="SVGc5VAiQ9E" class="x593s2b1w"/><path id="SVGygxtibJB" class="zk54bniag"/></defs><g class="fmi-body"><use href="#SVGc5VAiQ9E" transform="translate(0 .9)" class="l07gnfuxz"/><use fill="url(#SVGwZc5pckR)" href="#SVGc5VAiQ9E"/><g clip-path="url(#SVGySsEVdNq)"><use stroke="url(#SVGVEkIfdet)" href="#SVGc5VAiQ9E" class="r7j9bcbay"/></g></g><g class="fmi-accent"><use href="#SVGygxtibJB" transform="translate(0 .9)" class="l07gnfuxz"/><use fill="url(#SVGTxkKwctx)" href="#SVGygxtibJB"/><g clip-path="url(#SVGymirIcIx)"><use stroke="url(#SVGVEkIfdet)" href="#SVGygxtibJB" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:rotate-right-grid",
	});
}

export default Component;
