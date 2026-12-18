import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oeth1n_7j.css';
import '../../css/c/c_9p2xb_v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oeth1n_7j"/><path class="c_9p2xb_v"/>`,
		"fallback": "pikaicons:youtube",
	});
}

export default Component;
