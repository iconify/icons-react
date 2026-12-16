import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/m/m7uiy6jwo.css';
import '../../css/s/sxh2y4cne.css';
import '../../css/e/ev8fcobsm.css';
import '../../css/s/s4cv1yogt.css';
import '../../css/q/qxves5bfh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="m7uiy6jwo wm-k"/><path class="sxh2y4cne wm-k"/><path class="ev8fcobsm"/><path class="s4cv1yogt"/><path class="qxves5bfh wm-s"/></g>`,
		"fallback": "withicons-bauhaus:image-down",
	});
}

export default Component;
