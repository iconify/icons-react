import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/y/y38b4xb9m.css';
import '../../css/n/n7-4qbc1o.css';
import '../../css/x/xcgr9ob6u.css';
import '../../css/x/xz2vrp73k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGMaeUQXFX" x1="9.01" x2="15.01" y1="4" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGMaeUQXFX)" class="y38b4xb9m"/><path class="n7-4qbc1o wm-shine"/><path class="wm-shine xcgr9ob6u"/><path class="wm-shine xz2vrp73k"/></g>`,
		"fallback": "withicons-utsav:folder-kanban",
	});
}

export default Component;
