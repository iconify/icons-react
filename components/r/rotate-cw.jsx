import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fw9vmi3mm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fw9vmi3mm"/>`,
		"fallback": "qingicon:rotate-cw",
	});
}

export default Component;
