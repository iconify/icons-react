import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x_97n0bva.css';
import '../../css/e/e6cpdl9hj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x_97n0bva"/><path class="e6cpdl9hj"/>`,
		"fallback": "pikaicons:eraser-line-contrast",
	});
}

export default Component;
