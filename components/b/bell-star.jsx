import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cnnbb831h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cnnbb831h"/>`,
		"fallback": "nodo:bell-star",
	});
}

export default Component;
