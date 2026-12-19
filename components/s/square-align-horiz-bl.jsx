import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ujj2_xbsq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ujj2_xbsq"/>`,
		"fallback": "qingicon:square-align-horiz-bl",
	});
}

export default Component;
