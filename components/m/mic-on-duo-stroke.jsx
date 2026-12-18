import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t1v3txbkn.css';
import '../../css/y/yvamnobmx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t1v3txbkn"/><path class="yvamnobmx"/>`,
		"fallback": "pikaicons:mic-on-duo-stroke",
	});
}

export default Component;
