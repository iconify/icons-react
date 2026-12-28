import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q9_05oblb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q9_05oblb"/>`,
		"fallback": "kubai-line:cursor",
	});
}

export default Component;
