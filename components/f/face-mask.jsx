import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/e/eryoh7a9q.css';
import '../../css/z/z_xwp4b_j.css';
import '../../css/b/b8vz0r0ll.css';
import '../../css/c/ctsc7lboo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="eryoh7a9q wm-shadow"/><path class="z_xwp4b_j"/><path class="b8vz0r0ll wm-shine"/><path class="ctsc7lboo"/></g>`,
		"fallback": "withicons-retro:face-mask",
	});
}

export default Component;
