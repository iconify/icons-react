import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wza_ru00o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wza_ru00o"/>`,
		"fallback": "nodo:pin-cluster",
	});
}

export default Component;
