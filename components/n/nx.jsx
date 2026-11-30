import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y2g4is_ts.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y2g4is_ts"/>`,
		"fallback": "simple-icons:nx",
	});
}

export default Component;
