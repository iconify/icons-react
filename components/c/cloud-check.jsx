import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ok6evz37v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ok6evz37v"/>`,
		"fallback": "qingicon:cloud-check",
	});
}

export default Component;
