import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vrey3-8ty.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vrey3-8ty"/>`,
		"fallback": "withicons:map-pin-house-solid",
	});
}

export default Component;
