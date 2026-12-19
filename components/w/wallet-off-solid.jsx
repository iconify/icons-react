import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hhyu036_i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hhyu036_i"/>`,
		"fallback": "iconaut:wallet-off-solid",
	});
}

export default Component;
