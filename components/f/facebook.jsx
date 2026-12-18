import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kxe3pt04r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kxe3pt04r"/>`,
		"fallback": "pikaicons:facebook",
	});
}

export default Component;
