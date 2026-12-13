import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/akry2hopr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="akry2hopr primary"/>`,
		"fallback": "iconaut:android-duotone",
	});
}

export default Component;
