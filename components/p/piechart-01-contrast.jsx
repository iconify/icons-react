import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cu3y7oyyc.css';
import '../../css/e/elvgm9e2m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cu3y7oyyc"/><path class="elvgm9e2m"/>`,
		"fallback": "pikaicons:piechart-01-contrast",
	});
}

export default Component;
