import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/i/imtkzy0rk.css';
import '../../css/j/j_mnyufux.css';
import '../../css/a/aef6k-bbg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="imtkzy0rk"/><path class="j_mnyufux"/><path class="aef6k-bbg"/></g>`,
		"fallback": "withicons-bauhaus:leafy-green",
	});
}

export default Component;
