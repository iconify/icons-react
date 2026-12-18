import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v1fvvgbin.css';
import '../../css/l/l3j6icb_l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v1fvvgbin"/><path class="l3j6icb_l"/>`,
		"fallback": "pikaicons:shield-duo-stroke",
	});
}

export default Component;
