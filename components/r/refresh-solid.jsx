import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p5r1n0bod.css';
import '../../css/r/r3r9__2ed.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p5r1n0bod"/><path class="r3r9__2ed"/>`,
		"fallback": "pikaicons:refresh-solid",
	});
}

export default Component;
