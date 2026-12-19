import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/it_197q_x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="it_197q_x"/>`,
		"fallback": "qingicon:cloud-link",
	});
}

export default Component;
