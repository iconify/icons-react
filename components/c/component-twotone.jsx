import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vax-b9b2k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vax-b9b2k"/>`,
		"fallback": "fmicon:component-twotone",
	});
}

export default Component;
