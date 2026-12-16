import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/b/buvvl5nxa.css';
import '../../css/u/u1q0qnbww.css';
import '../../css/h/h6e9mgb4l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="buvvl5nxa"/><path class="u1q0qnbww"/><path class="h6e9mgb4l"/></g>`,
		"fallback": "withicons-bauhaus:folder-input",
	});
}

export default Component;
