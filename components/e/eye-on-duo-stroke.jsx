import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i1o95zhko.css';
import '../../css/l/losky_bho.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="i1o95zhko"/><path class="losky_bho"/>`,
		"fallback": "pikaicons:eye-on-duo-stroke",
	});
}

export default Component;
