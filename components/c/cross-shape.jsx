import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qqplg9b5a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qqplg9b5a"/>`,
		"fallback": "nodo:cross-shape",
	});
}

export default Component;
