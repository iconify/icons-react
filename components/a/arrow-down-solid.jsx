import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w_jv18clx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="w_jv18clx"/>`,
		"fallback": "pikaicons:arrow-down-solid",
	});
}

export default Component;
