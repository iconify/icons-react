import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tp_j6erhb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tp_j6erhb"/>`,
		"fallback": "kineticons:weblate-logo-filled",
	});
}

export default Component;
