import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y976l0bla.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wm-k y976l0bla"/>`,
		"fallback": "withicons:bamboo-solid",
	});
}

export default Component;
