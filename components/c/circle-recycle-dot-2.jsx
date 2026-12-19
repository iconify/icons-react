import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c7nohkbhg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="c7nohkbhg"/>`,
		"fallback": "qingicon:circle-recycle-dot-2",
	});
}

export default Component;
