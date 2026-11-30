import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ex_9bz7_r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ex_9bz7_r"/>`,
		"fallback": "kineticons:asana-logo",
	});
}

export default Component;
