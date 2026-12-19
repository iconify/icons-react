import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xdeidgb0e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xdeidgb0e"/>`,
		"fallback": "qingicon:brackets-check",
	});
}

export default Component;
