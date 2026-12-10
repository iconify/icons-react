import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mt6noub5x.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mt6noub5x"/>`,
		"fallback": "pullo:saxophone-bold",
	});
}

export default Component;
