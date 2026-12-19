import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/oewfm8b4m.css';
import '../../css/z/z-wj5t2su.css';
import '../../css/v/vc--wpv5i.css';
import '../../css/d/dqkpc7bft.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/v/vd0hcp7nh.css';
import '../../css/s/sy4nzbc-m.css';
import '../../css/y/yrmi7kb5u.css';
import '../../css/r/r7j9bcbay.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG17Ce0dXM" x1="0" x2="0" y1="0" y2="1"><stop class="oewfm8b4m"/><stop offset="1" class="z-wj5t2su"/></linearGradient><linearGradient id="SVGWuW6Be1w" x1="0" x2="0" y1="0" y2="1"><stop class="vc--wpv5i"/><stop offset="1" class="dqkpc7bft"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><path id="SVGOTncdddR" class="vd0hcp7nh"/><path id="SVGKE5leb2D" class="sy4nzbc-m"/><clipPath id="SVGQNAT7clE"><use href="#SVGOTncdddR"/></clipPath></defs><g class="fmi-body"><use href="#SVGOTncdddR" transform="translate(0 .9)" class="yrmi7kb5u"/><use fill="url(#SVG17Ce0dXM)" href="#SVGOTncdddR"/><g clip-path="url(#SVGQNAT7clE)"><use stroke="url(#SVGVEkIfdet)" href="#SVGOTncdddR" class="r7j9bcbay"/></g></g><use fill="url(#SVGWuW6Be1w)" class="fmi-detail" href="#SVGKE5leb2D"/></g>`,
		"fallback": "fmicon-color:mask",
	});
}

export default Component;
