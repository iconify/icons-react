import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xwgn-0bnm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xwgn-0bnm"/>`,
		"fallback": "qingicon:brackets-angle",
	});
}

export default Component;
