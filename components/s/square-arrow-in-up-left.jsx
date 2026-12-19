import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fpljjl4dz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fpljjl4dz"/>`,
		"fallback": "qingicon:square-arrow-in-up-left",
	});
}

export default Component;
