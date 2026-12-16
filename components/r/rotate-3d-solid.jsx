import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wacb2dpny.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wacb2dpny"/>`,
		"fallback": "withicons:rotate-3d-solid",
	});
}

export default Component;
