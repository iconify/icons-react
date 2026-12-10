import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sokwkk77g.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sokwkk77g"/>`,
		"fallback": "pullo:map-pin-user-thin",
	});
}

export default Component;
