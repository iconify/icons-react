import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w02oxllsu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="w02oxllsu"/>`,
		"fallback": "meteor-icons:hash",
	});
}

export default Component;
