import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/eyo272b6n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="eyo272b6n"/>`,
		"fallback": "pikaicons:key-left",
	});
}

export default Component;
