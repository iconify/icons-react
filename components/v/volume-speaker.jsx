import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jh8q0-0kt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jh8q0-0kt"/>`,
		"fallback": "kineticons:volume-speaker",
	});
}

export default Component;
