import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gqr8eu--u.css';
import '../../css/e/eongcacdl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gqr8eu--u"/><path clip-rule="evenodd" class="eongcacdl"/>`,
		"fallback": "pikaicons:sun-duo-solid",
	});
}

export default Component;
