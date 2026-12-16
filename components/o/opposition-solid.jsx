import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/u-wg_vo6e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="u-wg_vo6e"/>`,
		"fallback": "iconaut:opposition-solid",
	});
}

export default Component;
