import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/asca7bcfg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="asca7bcfg"/>`,
		"fallback": "nodo:eyedropper-plus",
	});
}

export default Component;
