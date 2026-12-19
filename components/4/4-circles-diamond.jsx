import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uihhmbuhq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uihhmbuhq"/>`,
		"fallback": "qingicon:4-circles-diamond",
	});
}

export default Component;
