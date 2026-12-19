import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h_qbdmboj.css';
import '../../css/l/ly2tozxwq.css';
import '../../css/n/nlf-85b9t.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/d/dfdznmv6n.css';
import '../../css/a/ae4bzbbqx.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGcUMj2YNN" x1="0" x2="0" y1="0" y2="1"><stop class="h_qbdmboj"/><stop offset="1" class="ly2tozxwq"/></linearGradient><linearGradient id="SVGiwqJDyFw" x1="0" x2="0" y1="0" y2="1"><stop class="ly2tozxwq"/><stop offset="1" class="nlf-85b9t"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGQiAOFcKX"><use href="#SVGU43t6dkN"/></clipPath><clipPath id="SVGIdksaexf"><use href="#SVGhMgC8dVt"/></clipPath><path id="SVGU43t6dkN" class="dfdznmv6n"/><path id="SVGhMgC8dVt" class="ae4bzbbqx"/></defs><g class="fmi-accent"><use href="#SVGU43t6dkN" transform="translate(0 .9)" class="xh27rvihv"/><use fill="url(#SVGiwqJDyFw)" href="#SVGU43t6dkN"/><g clip-path="url(#SVGQiAOFcKX)"><use stroke="url(#SVGVEkIfdet)" href="#SVGU43t6dkN" class="r7j9bcbay"/></g></g><g class="fmi-body"><use href="#SVGhMgC8dVt" transform="translate(0 .9)" class="xh27rvihv"/><use fill="url(#SVGcUMj2YNN)" href="#SVGhMgC8dVt"/><g clip-path="url(#SVGIdksaexf)"><use stroke="url(#SVGVEkIfdet)" href="#SVGhMgC8dVt" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:kanban",
	});
}

export default Component;
