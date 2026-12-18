import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/ncg8bx25t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ncg8bx25t"/>`,
		"fallback": "nodo:upload-pause",
	});
}

export default Component;
