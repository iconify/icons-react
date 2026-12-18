import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/devu871go.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="devu871go"/>`,
		"fallback": "pikaicons:twitch-solid",
	});
}

export default Component;
