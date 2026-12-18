import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f_0896r2d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f_0896r2d"/>`,
		"fallback": "pikaicons:heart-solid",
	});
}

export default Component;
