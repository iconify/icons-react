import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/ngl5y4-oh.css';
import '../../css/v/varj5fbwe.css';
import '../../css/v/vc--wpv5i.css';
import '../../css/d/dqkpc7bft.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/s/sbztfyb-p.css';
import '../../css/f/f1hwuwhil.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGwZc5pckR" x1="0" x2="0" y1="0" y2="1"><stop class="ngl5y4-oh"/><stop offset="1" class="varj5fbwe"/></linearGradient><linearGradient id="SVGWuW6Be1w" x1="0" x2="0" y1="0" y2="1"><stop class="vc--wpv5i"/><stop offset="1" class="dqkpc7bft"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><path id="SVG6MlQAeuC" class="sbztfyb-p"/><path id="SVGHxczhb5r" class="f1hwuwhil"/><clipPath id="SVGMnupqeIp"><use href="#SVG6MlQAeuC"/></clipPath></defs><g class="fmi-body"><use href="#SVG6MlQAeuC" transform="translate(0 .9)" class="l07gnfuxz"/><use fill="url(#SVGwZc5pckR)" href="#SVG6MlQAeuC"/><g clip-path="url(#SVGMnupqeIp)"><use stroke="url(#SVGVEkIfdet)" href="#SVG6MlQAeuC" class="r7j9bcbay"/></g></g><use fill="url(#SVGWuW6Be1w)" class="fmi-detail" href="#SVGHxczhb5r"/></g>`,
		"fallback": "fmicon-color:discover",
	});
}

export default Component;
