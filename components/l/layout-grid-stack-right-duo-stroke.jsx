import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z-a86b9uj.css';
import '../../css/y/yi33xnb1z.css';
import '../../css/w/wh01rnbpy.css';
import '../../css/h/h5x6vvb4h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="z-a86b9uj"><path class="yi33xnb1z"/><path class="wh01rnbpy"/></g><path class="h5x6vvb4h"/>`,
		"fallback": "pikaicons:layout-grid-stack-right-duo-stroke",
	});
}

export default Component;
