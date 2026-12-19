import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w-sl_g65l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="primary w-sl_g65l"/>`,
		"fallback": "iconaut:circuit-junction-duotone",
	});
}

export default Component;
