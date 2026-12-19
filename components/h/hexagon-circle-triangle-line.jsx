import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vou9n_hhk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vou9n_hhk"/>`,
		"fallback": "qingicon:hexagon-circle-triangle-line",
	});
}

export default Component;
