import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dhv_nobqw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dhv_nobqw"/>`,
		"fallback": "nodo:smartphone-download",
	});
}

export default Component;
