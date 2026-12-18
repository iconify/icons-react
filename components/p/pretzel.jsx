import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pceu_zb_z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pceu_zb_z"/>`,
		"fallback": "nodo:pretzel",
	});
}

export default Component;
