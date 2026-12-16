import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wotj3rbnt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="primary wotj3rbnt"/>`,
		"fallback": "iconaut:opposition-duotone",
	});
}

export default Component;
