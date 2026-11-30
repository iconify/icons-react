import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/ac-r0fb8a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ac-r0fb8a"/>`,
		"fallback": "kineticons:json-logo",
	});
}

export default Component;
