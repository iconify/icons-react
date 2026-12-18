import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ivcaf660y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ivcaf660y"/>`,
		"fallback": "nodo:hand-spread",
	});
}

export default Component;
