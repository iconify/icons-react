import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h_qbdmboj.css';
import '../../css/l/ly2tozxwq.css';
import '../../css/v/vc--wpv5i.css';
import '../../css/d/dqkpc7bft.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/i/ij3mhdcrd.css';
import '../../css/o/o7lzgpb3c.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGcUMj2YNN" x1="0" x2="0" y1="0" y2="1"><stop class="h_qbdmboj"/><stop offset="1" class="ly2tozxwq"/></linearGradient><linearGradient id="SVGWuW6Be1w" x1="0" x2="0" y1="0" y2="1"><stop class="vc--wpv5i"/><stop offset="1" class="dqkpc7bft"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><path id="SVGgH6lScrR" class="ij3mhdcrd"/><path id="SVGFiY6LF9l" class="o7lzgpb3c"/><clipPath id="SVG7gq4xcui"><use href="#SVGgH6lScrR"/></clipPath></defs><g class="fmi-body"><use href="#SVGgH6lScrR" transform="translate(0 .9)" class="xh27rvihv"/><use fill="url(#SVGcUMj2YNN)" href="#SVGgH6lScrR"/><g clip-path="url(#SVG7gq4xcui)"><use stroke="url(#SVGVEkIfdet)" href="#SVGgH6lScrR" class="r7j9bcbay"/></g></g><use fill="url(#SVGWuW6Be1w)" class="fmi-detail" href="#SVGFiY6LF9l"/></g>`,
		"fallback": "fmicon-color:forbidden-2",
	});
}

export default Component;
