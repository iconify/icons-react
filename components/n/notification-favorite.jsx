import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/rxu3h85bh.css';
import '../../css/i/i0wn71bkn.css';
import '../../css/x/x2bl8tbmi.css';
import '../../css/v/vc--wpv5i.css';
import '../../css/d/dqkpc7bft.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/b/bxnrejcyt.css';
import '../../css/g/gz2bykb5e.css';
import '../../css/t/tc709dzqr.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG10eageIY" x1="0" x2="0" y1="0" y2="1"><stop class="rxu3h85bh"/><stop offset="1" class="i0wn71bkn"/></linearGradient><linearGradient id="SVGoxPNudSk" x1="0" x2="0" y1="0" y2="1"><stop class="i0wn71bkn"/><stop offset="1" class="x2bl8tbmi"/></linearGradient><linearGradient id="SVGWuW6Be1w" x1="0" x2="0" y1="0" y2="1"><stop class="vc--wpv5i"/><stop offset="1" class="dqkpc7bft"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><path id="SVGn0dkyzyN" class="bxnrejcyt"/><path id="SVGDamrBdHK" class="gz2bykb5e"/><path id="SVGRD08icln" class="tc709dzqr"/><clipPath id="SVGwwe6TbuE"><use href="#SVGn0dkyzyN"/></clipPath><clipPath id="SVGZTTvvdxZ"><use href="#SVGDamrBdHK"/></clipPath></defs><g class="fmi-accent"><use href="#SVGn0dkyzyN" transform="translate(0 .9)" class="x739pfb2i"/><use fill="url(#SVGoxPNudSk)" href="#SVGn0dkyzyN"/><g clip-path="url(#SVGwwe6TbuE)"><use stroke="url(#SVGVEkIfdet)" href="#SVGn0dkyzyN" class="r7j9bcbay"/></g></g><g class="fmi-body"><use href="#SVGDamrBdHK" transform="translate(0 .9)" class="x739pfb2i"/><use fill="url(#SVG10eageIY)" href="#SVGDamrBdHK"/><g clip-path="url(#SVGZTTvvdxZ)"><use stroke="url(#SVGVEkIfdet)" href="#SVGDamrBdHK" class="r7j9bcbay"/></g></g><use fill="url(#SVGWuW6Be1w)" class="fmi-detail" href="#SVGRD08icln"/></g>`,
		"fallback": "fmicon-color:notification-favorite",
	});
}

export default Component;
