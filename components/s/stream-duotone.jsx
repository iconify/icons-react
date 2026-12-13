import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yi4ax0b_n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="primary yi4ax0b_n"/>`,
		"fallback": "iconaut:stream-duotone",
	});
}

export default Component;
