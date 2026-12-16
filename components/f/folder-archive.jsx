import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/s/sj1_t0b3s.css';
import '../../css/x/xpt170xnp.css';
import '../../css/g/gdn4onfob.css';
import '../../css/z/zasi7bcab.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGMaeUQXFX" x1="9.01" x2="15.01" y1="4" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGMaeUQXFX)" class="sj1_t0b3s"/><path class="wm-shine xpt170xnp"/><path class="gdn4onfob wm-shine"/><path class="wm-shine zasi7bcab"/></g>`,
		"fallback": "withicons-utsav:folder-archive",
	});
}

export default Component;
