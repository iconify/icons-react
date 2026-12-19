import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vf49z2b_t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vf49z2b_t"/>`,
		"fallback": "qingicon:refresh-2-plus",
	});
}

export default Component;
