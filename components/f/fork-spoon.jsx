import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kxhd8p3pu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kxhd8p3pu"/>`,
		"fallback": "qingicon:fork-spoon",
	});
}

export default Component;
