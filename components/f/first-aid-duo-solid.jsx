import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/msjeq2b4o.css';
import '../../css/l/l8zy4_b_y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="msjeq2b4o"/><path class="l8zy4_b_y"/>`,
		"fallback": "pikaicons:first-aid-duo-solid",
	});
}

export default Component;
