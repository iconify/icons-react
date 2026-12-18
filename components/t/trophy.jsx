import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pe32i38tk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pe32i38tk"/>`,
		"fallback": "pikaicons:trophy",
	});
}

export default Component;
