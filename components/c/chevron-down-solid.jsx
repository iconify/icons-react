import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nkp-58b8l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nkp-58b8l"/>`,
		"fallback": "pikaicons:chevron-down-solid",
	});
}

export default Component;
