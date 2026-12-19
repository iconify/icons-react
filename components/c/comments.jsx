import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qgfa38b2m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qgfa38b2m"/>`,
		"fallback": "qingicon:comments",
	});
}

export default Component;
