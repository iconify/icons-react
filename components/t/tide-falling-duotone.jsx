import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f_k2hnbeq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f_k2hnbeq primary"/>`,
		"fallback": "iconaut:tide-falling-duotone",
	});
}

export default Component;
