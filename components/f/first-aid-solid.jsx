import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vkxn7mwvc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="vkxn7mwvc"/>`,
		"fallback": "pikaicons:first-aid-solid",
	});
}

export default Component;
