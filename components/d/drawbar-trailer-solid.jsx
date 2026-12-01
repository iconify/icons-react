import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xjfy4mbxp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xjfy4mbxp"/>`,
		"fallback": "iconaut:drawbar-trailer-solid",
	});
}

export default Component;
