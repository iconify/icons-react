import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qnsp_963y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qnsp_963y"/>`,
		"fallback": "nodo:hotfix",
	});
}

export default Component;
