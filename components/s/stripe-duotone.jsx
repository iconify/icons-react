import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/ze79liwrt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="primary ze79liwrt"/>`,
		"fallback": "iconaut:stripe-duotone",
	});
}

export default Component;
