import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/isx9alh3t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="isx9alh3t"/>`,
		"fallback": "withicons:arrow-big-down",
	});
}

export default Component;
