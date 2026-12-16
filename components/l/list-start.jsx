import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/q/qymfvjbfq.css';
import '../../css/j/jbj3glbjy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="qymfvjbfq"/><path class="jbj3glbjy"/></g>`,
		"fallback": "withicons-retro:list-start",
	});
}

export default Component;
