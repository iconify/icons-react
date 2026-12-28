import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g7ho0h6pj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g7ho0h6pj"/>`,
		"fallback": "vadivam:arrow-big-down-dash",
	});
}

export default Component;
