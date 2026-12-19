import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ucj2j5bxz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ucj2j5bxz"/>`,
		"fallback": "qingicon:chevron-wide-up-s",
	});
}

export default Component;
