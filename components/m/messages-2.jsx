import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h_qbdmboj.css';
import '../../css/l/ly2tozxwq.css';
import '../../css/n/nlf-85b9t.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/h/h09j3j1ip.css';
import '../../css/s/sqxxueb5v.css';
import '../../css/x/xh27rvihv.css';
import '../../css/r/r7j9bcbay.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGcUMj2YNN" x1="0" x2="0" y1="0" y2="1"><stop class="h_qbdmboj"/><stop offset="1" class="ly2tozxwq"/></linearGradient><linearGradient id="SVGiwqJDyFw" x1="0" x2="0" y1="0" y2="1"><stop class="ly2tozxwq"/><stop offset="1" class="nlf-85b9t"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGlp4rMM0b"><use href="#SVGTRN56bVT"/></clipPath><clipPath id="SVGAgzBWd9h"><use href="#SVGBeZyytmo"/></clipPath><path id="SVGTRN56bVT" class="h09j3j1ip"/><path id="SVGBeZyytmo" class="sqxxueb5v"/></defs><g class="fmi-body"><use href="#SVGTRN56bVT" transform="translate(0 .9)" class="xh27rvihv"/><use fill="url(#SVGcUMj2YNN)" href="#SVGTRN56bVT"/><g clip-path="url(#SVGlp4rMM0b)"><use stroke="url(#SVGVEkIfdet)" href="#SVGTRN56bVT" class="r7j9bcbay"/></g></g><g class="fmi-accent"><use href="#SVGBeZyytmo" transform="translate(0 .9)" class="xh27rvihv"/><use fill="url(#SVGiwqJDyFw)" href="#SVGBeZyytmo"/><g clip-path="url(#SVGAgzBWd9h)"><use stroke="url(#SVGVEkIfdet)" href="#SVGBeZyytmo" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:messages-2",
	});
}

export default Component;
