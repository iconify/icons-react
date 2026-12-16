import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/y/yaqss61sf.css';
import '../../css/f/fn6ecxbej.css';
import '../../css/k/k4memnbjw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="yaqss61sf"/><path class="fn6ecxbej"/><path class="k4memnbjw"/></g>`,
		"fallback": "withicons-bauhaus:flask-round",
	});
}

export default Component;
