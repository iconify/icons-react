import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q5q_a-bdz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q5q_a-bdz"/>`,
		"fallback": "lucide:grid-lines",
	});
}

export default Component;
