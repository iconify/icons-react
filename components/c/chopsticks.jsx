import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/aueunob4i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="aueunob4i"/>`,
		"fallback": "nodo:chopsticks",
	});
}

export default Component;
