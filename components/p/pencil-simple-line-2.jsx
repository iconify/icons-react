import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qua9aiz2r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qua9aiz2r"/>`,
		"fallback": "qingicon:pencil-simple-line-2",
	});
}

export default Component;
