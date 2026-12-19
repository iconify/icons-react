import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h_qbdmboj.css';
import '../../css/l/ly2tozxwq.css';
import '../../css/v/vc--wpv5i.css';
import '../../css/d/dqkpc7bft.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/p/p1ayp0dht.css';
import '../../css/y/y0oq6pwrx.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGcUMj2YNN" x1="0" x2="0" y1="0" y2="1"><stop class="h_qbdmboj"/><stop offset="1" class="ly2tozxwq"/></linearGradient><linearGradient id="SVGWuW6Be1w" x1="0" x2="0" y1="0" y2="1"><stop class="vc--wpv5i"/><stop offset="1" class="dqkpc7bft"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><path id="SVGx5hsDbuk" class="p1ayp0dht"/><path id="SVG8JJIiJQK" class="y0oq6pwrx"/><clipPath id="SVGUOAk49bt"><use href="#SVGx5hsDbuk"/></clipPath></defs><g class="fmi-body"><use href="#SVGx5hsDbuk" transform="translate(0 .9)" class="xh27rvihv"/><use fill="url(#SVGcUMj2YNN)" href="#SVGx5hsDbuk"/><g clip-path="url(#SVGUOAk49bt)"><use stroke="url(#SVGVEkIfdet)" href="#SVGx5hsDbuk" class="r7j9bcbay"/></g></g><use fill="url(#SVGWuW6Be1w)" class="fmi-detail" href="#SVG8JJIiJQK"/></g>`,
		"fallback": "fmicon-color:grammerly",
	});
}

export default Component;
