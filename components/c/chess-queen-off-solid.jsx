import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nd94-5eua.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nd94-5eua"/>`,
		"fallback": "iconaut:chess-queen-off-solid",
	});
}

export default Component;
