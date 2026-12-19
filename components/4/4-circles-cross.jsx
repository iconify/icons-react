import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wcd2cac7g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wcd2cac7g"/>`,
		"fallback": "qingicon:4-circles-cross",
	});
}

export default Component;
