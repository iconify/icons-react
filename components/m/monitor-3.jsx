import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l70ce2z6j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l70ce2z6j"/>`,
		"fallback": "qingicon:monitor-3",
	});
}

export default Component;
