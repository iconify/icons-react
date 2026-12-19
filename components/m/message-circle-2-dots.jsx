import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h4_z83g9o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h4_z83g9o"/>`,
		"fallback": "qingicon:message-circle-2-dots",
	});
}

export default Component;
