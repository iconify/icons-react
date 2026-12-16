import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/o/o8bk16a1t.css';
import '../../css/v/vmb4o3bwa.css';
import '../../css/v/vltlvcb9y.css';
import '../../css/d/dcv0kpblv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGMaeUQXFX" x1="9.01" x2="15.01" y1="4" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGMaeUQXFX)" class="o8bk16a1t"/><path class="vmb4o3bwa wm-shine"/><path class="vltlvcb9y wm-shine"/><path class="dcv0kpblv wm-shine"/></g>`,
		"fallback": "withicons-utsav:folder-sync",
	});
}

export default Component;
