import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y805ns95q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="primary y805ns95q"/>`,
		"fallback": "iconaut:react-duotone",
	});
}

export default Component;
