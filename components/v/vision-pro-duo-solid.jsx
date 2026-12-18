import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/unvkn337p.css';
import '../../css/y/y58lsibug.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="unvkn337p"/><path class="y58lsibug"/>`,
		"fallback": "pikaicons:vision-pro-duo-solid",
	});
}

export default Component;
