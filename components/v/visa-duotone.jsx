import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ysabd-b9u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="primary ysabd-b9u"/>`,
		"fallback": "iconaut:visa-duotone",
	});
}

export default Component;
