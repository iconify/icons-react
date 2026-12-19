import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sjfotmbnl.css';
import '../../css/g/g9omvcb3j.css';
import '../../css/f/f50knybvr.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/e/e9il2vb2i.css';
import '../../css/j/jfe-3hb2b.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGVZhOSdZL" x1="0" x2="0" y1="0" y2="1"><stop class="sjfotmbnl"/><stop offset="1" class="g9omvcb3j"/></linearGradient><linearGradient id="SVGFtLvVTdk" x1="0" x2="0" y1="0" y2="1"><stop class="g9omvcb3j"/><stop offset="1" class="f50knybvr"/></linearGradient><linearGradient id="SVGVEkIfdet" x1="0" x2="0" y1="0" y2=".55"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><clipPath id="SVGH0loLbMr"><use href="#SVGm3uf9dij"/></clipPath><clipPath id="SVGzAlROcmv"><use href="#SVGQNE9femv"/></clipPath><path id="SVGm3uf9dij" class="e9il2vb2i"/><path id="SVGQNE9femv" class="jfe-3hb2b"/></defs><g class="fmi-accent"><use href="#SVGm3uf9dij" transform="translate(0 .9)" class="steu_wb-s"/><use fill="url(#SVGFtLvVTdk)" href="#SVGm3uf9dij"/><g clip-path="url(#SVGH0loLbMr)"><use stroke="url(#SVGVEkIfdet)" href="#SVGm3uf9dij" class="r7j9bcbay"/></g></g><g class="fmi-body"><use href="#SVGQNE9femv" transform="translate(0 .9)" class="steu_wb-s"/><use fill="url(#SVGVZhOSdZL)" href="#SVGQNE9femv"/><g clip-path="url(#SVGzAlROcmv)"><use stroke="url(#SVGVEkIfdet)" href="#SVGQNE9femv" class="r7j9bcbay"/></g></g></g>`,
		"fallback": "fmicon-color:blend",
	});
}

export default Component;
