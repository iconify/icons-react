import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jn4a6bc_a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jn4a6bc_a"/>`,
		"fallback": "fmicon:monitor-bold",
	});
}

export default Component;
