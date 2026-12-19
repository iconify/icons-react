import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xcc6sxueu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xcc6sxueu"/>`,
		"fallback": "fmicon:chainlink-link-outline",
	});
}

export default Component;
