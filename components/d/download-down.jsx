import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hnf49cb7x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hnf49cb7x"/>`,
		"fallback": "pikaicons:download-down",
	});
}

export default Component;
