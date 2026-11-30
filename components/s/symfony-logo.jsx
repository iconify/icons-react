import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/elahc4bll.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="elahc4bll"/>`,
		"fallback": "kineticons:symfony-logo",
	});
}

export default Component;
