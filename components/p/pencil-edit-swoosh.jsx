import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n96f2ubcr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n96f2ubcr"/>`,
		"fallback": "pikaicons:pencil-edit-swoosh",
	});
}

export default Component;
