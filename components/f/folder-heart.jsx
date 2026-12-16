import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/o/o5o-1sb0f.css';
import '../../css/j/j7w5v8jvk.css';
import '../../css/a/azqvr84oo.css';
import '../../css/r/r_hj8m7-d.css';
import '../../css/x/xa--g7b4p.css';
import '../../css/x/xseczbc0a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGMaeUQXFX" x1="9.01" x2="15.01" y1="4" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGMaeUQXFX)" class="o5o-1sb0f"/><path class="j7w5v8jvk wm-shine"/><path class="azqvr84oo wm-shine"/><path class="r_hj8m7-d wm-shine"/><path class="wm-shine xa--g7b4p"/><path class="wm-shine xseczbc0a"/></g>`,
		"fallback": "withicons-utsav:folder-heart",
	});
}

export default Component;
