import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a49bcw2uz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a49bcw2uz"/>`,
		"fallback": "kineticons:gurobi-logo-filled",
	});
}

export default Component;
