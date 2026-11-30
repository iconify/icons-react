import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w97ro82bj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="w97ro82bj"/>`,
		"fallback": "kineticons:env-logo-filled",
	});
}

export default Component;
