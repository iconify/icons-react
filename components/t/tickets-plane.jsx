import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/l/ldrzr0b0v.css';
import '../../css/z/zp82gob9o.css';
import '../../css/h/hhpj5xboy.css';
import '../../css/c/cvjtlac8w.css';
import '../../css/l/lz197pbdb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGEGoVtdZz" x1="9" x2="14" y1="5.5" y2="18.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGEGoVtdZz)" class="ldrzr0b0v wm-k"/><path class="wm-shine zp82gob9o"/><path class="hhpj5xboy wm-k"/><path class="cvjtlac8w wm-k"/><path class="lz197pbdb wm-s"/></g>`,
		"fallback": "withicons-utsav:tickets-plane",
	});
}

export default Component;
