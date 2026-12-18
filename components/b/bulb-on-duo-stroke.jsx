import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w53uyxf4g.css';
import '../../css/r/ra9o1mz9j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="w53uyxf4g"/><path class="ra9o1mz9j"/>`,
		"fallback": "pikaicons:bulb-on-duo-stroke",
	});
}

export default Component;
