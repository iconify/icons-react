import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xwzeh_bgj.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xwzeh_bgj"/>`,
		"fallback": "pullo:chart-gantt-fill",
	});
}

export default Component;
