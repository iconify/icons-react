import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rdb027bkr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rdb027bkr"/>`,
		"fallback": "qingicon:scan-text",
	});
}

export default Component;
