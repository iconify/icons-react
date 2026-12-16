import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xk539o7ct.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xk539o7ct"/>`,
		"fallback": "iconaut:landscape-solid",
	});
}

export default Component;
