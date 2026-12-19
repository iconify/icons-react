import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mxryu6_hf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mxryu6_hf"/>`,
		"fallback": "siunta:contactless",
	});
}

export default Component;
