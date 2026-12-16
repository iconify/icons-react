import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/ty87qbcab.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ty87qbcab"/>`,
		"fallback": "meteor-icons:turn-right-up",
	});
}

export default Component;
