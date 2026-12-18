import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h38vu66dl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="h38vu66dl"/>`,
		"fallback": "pikaicons:toggle-on-solid",
	});
}

export default Component;
