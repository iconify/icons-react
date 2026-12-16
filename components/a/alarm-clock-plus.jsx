import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/i/i6jz-1cey.css';
import '../../css/e/eky02mb3r.css';
import '../../css/f/f6k2mubxm.css';
import '../../css/b/bgow5j1sh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG5uKAycmp" x1="8.99" x2="14.99" y1="1.24" y2="21.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVG5uKAycmp)" class="i6jz-1cey"/><path class="eky02mb3r wm-a"/><path class="f6k2mubxm wm-s"/><path class="bgow5j1sh wm-shine"/></g>`,
		"fallback": "withicons-utsav:alarm-clock-plus",
	});
}

export default Component;
