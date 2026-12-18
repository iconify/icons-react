import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hi9h_tmgw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hi9h_tmgw"/>`,
		"fallback": "pikaicons:pencil-edit",
	});
}

export default Component;
