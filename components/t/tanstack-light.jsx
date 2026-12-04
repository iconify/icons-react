import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/czy-bma8a.css';

const viewBox = {"width":64.04,"height":83.84};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="czy-bma8a"/>`,
		"fallback": "thesvg-color:tanstack-light",
	});
}

export default Component;
