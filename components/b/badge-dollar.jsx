import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x56urwbqi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x56urwbqi"/>`,
		"fallback": "qingicon:badge-dollar",
	});
}

export default Component;
