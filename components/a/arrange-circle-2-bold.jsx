import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vwsa2hk_r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vwsa2hk_r"/>`,
		"fallback": "fmicon:arrange-circle-2-bold",
	});
}

export default Component;
