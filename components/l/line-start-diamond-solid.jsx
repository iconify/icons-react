import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/loka4fbws.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="loka4fbws"/>`,
		"fallback": "iconaut:line-start-diamond-solid",
	});
}

export default Component;
