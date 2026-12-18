import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kuyca0bfx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kuyca0bfx"/>`,
		"fallback": "pikaicons:calendar-filled",
	});
}

export default Component;
