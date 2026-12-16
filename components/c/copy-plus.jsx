import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/u/u09hh64wc.css';
import '../../css/r/ra2aarbtt.css';
import '../../css/g/g-zaw8bti.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="u09hh64wc wm-k"/><path class="ra2aarbtt wm-a"/><path class="g-zaw8bti wm-s"/></g>`,
		"fallback": "withicons-bauhaus:copy-plus",
	});
}

export default Component;
