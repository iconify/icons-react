import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lkfgyab7i.css';
import '../../css/w/wk2-h0bju.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lkfgyab7i"/><path class="wk2-h0bju"/>`,
		"fallback": "pikaicons:check-tick-square-duo-stroke",
	});
}

export default Component;
