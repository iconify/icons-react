import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wshzdpbbe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wshzdpbbe"/>`,
		"fallback": "qingicon:layout-2-columns",
	});
}

export default Component;
