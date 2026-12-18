import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dy34s38km.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dy34s38km"/>`,
		"fallback": "pikaicons:chevron-up",
	});
}

export default Component;
