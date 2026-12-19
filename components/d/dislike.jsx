import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sjfotmbnl.css';
import '../../css/g/g9omvcb3j.css';
import '../../css/f/f50knybvr.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/g/gr7itac0z.css';
import '../../css/z/z2u-8kbmj.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGVZhOSdZL" x1="0" x2="0" y1="0" y2="1"><stop class="sjfotmbnl"/><stop offset="1" class="g9omvcb3j"/></linearGradient><linearGradient id="SVGFtLvVTdk" x1="0" x2="0" y1="0" y2="1"><stop class="g9omvcb3j"/><stop offset="1" class="f50knybvr"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGO3TpdFTR"><use href="#SVGEbuYecKt"/></clipPath><clipPath id="SVGZlRp5dAn"><use href="#SVGoGa7FbxQ"/></clipPath><path id="SVGEbuYecKt" class="gr7itac0z"/><path id="SVGoGa7FbxQ" class="z2u-8kbmj"/></defs><g class="fmi-body"><use href="#SVGEbuYecKt" transform="translate(0 .9)" class="steu_wb-s"/><use fill="url(#SVGVZhOSdZL)" href="#SVGEbuYecKt"/><g clip-path="url(#SVGO3TpdFTR)"><use stroke="url(#SVGVEkIfdet)" href="#SVGEbuYecKt" class="r7j9bcbay"/></g></g><g class="fmi-accent"><use href="#SVGoGa7FbxQ" transform="translate(0 .9)" class="steu_wb-s"/><use fill="url(#SVGFtLvVTdk)" href="#SVGoGa7FbxQ"/><g clip-path="url(#SVGZlRp5dAn)"><use stroke="url(#SVGVEkIfdet)" href="#SVGoGa7FbxQ" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:dislike",
	});
}

export default Component;
