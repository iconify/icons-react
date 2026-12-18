import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s1l1u5big.css';
import '../../css/w/wxb7t2bdm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="s1l1u5big"/><path class="wxb7t2bdm"/>`,
		"fallback": "pikaicons:heart-duo-stroke",
	});
}

export default Component;
