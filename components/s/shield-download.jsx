import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/eu7xstb2w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="eu7xstb2w"/>`,
		"fallback": "nodo:shield-download",
	});
}

export default Component;
