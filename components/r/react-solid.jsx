import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qkjp_vbts.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qkjp_vbts"/>`,
		"fallback": "iconaut:react-solid",
	});
}

export default Component;
