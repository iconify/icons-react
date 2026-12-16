import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/n/nbhq_xbum.css';
import '../../css/a/ag62kolns.css';
import '../../css/a/axfhtmhby.css';
import '../../css/a/ae0y29b-d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="nbhq_xbum wm-shadow"/><path class="ag62kolns wm-s"/><path class="axfhtmhby"/><path class="ae0y29b-d wm-s"/></g>`,
		"fallback": "withicons-retro:signal-zero",
	});
}

export default Component;
