import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h10wy6krm.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h10wy6krm"/>`,
		"fallback": "thesvg-color:ghosting-light",
	});
}

export default Component;
