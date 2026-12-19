import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sjfotmbnl.css';
import '../../css/g/g9omvcb3j.css';
import '../../css/v/vc--wpv5i.css';
import '../../css/d/dqkpc7bft.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/g/gg_vabcpo.css';
import '../../css/w/w92cwjbgu.css';
import '../../css/s/steu_wb-s.css';
import '../../css/r/r7j9bcbay.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGVZhOSdZL" x1="0" x2="0" y1="0" y2="1"><stop class="sjfotmbnl"/><stop offset="1" class="g9omvcb3j"/></linearGradient><linearGradient id="SVGWuW6Be1w" x1="0" x2="0" y1="0" y2="1"><stop class="vc--wpv5i"/><stop offset="1" class="dqkpc7bft"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><path id="SVGUphhbcZT" class="gg_vabcpo"/><path id="SVGv1YXJcBn" class="w92cwjbgu"/><clipPath id="SVGqgVIHvpK"><use href="#SVGUphhbcZT"/></clipPath></defs><g class="fmi-body"><use href="#SVGUphhbcZT" transform="translate(0 .9)" class="steu_wb-s"/><use fill="url(#SVGVZhOSdZL)" href="#SVGUphhbcZT"/><g clip-path="url(#SVGqgVIHvpK)"><use stroke="url(#SVGVEkIfdet)" href="#SVGUphhbcZT" class="r7j9bcbay"/></g></g><use fill="url(#SVGWuW6Be1w)" class="fmi-detail" href="#SVGv1YXJcBn"/></g>`,
		"fallback": "fmicon-color:cloud-sunny",
	});
}

export default Component;
