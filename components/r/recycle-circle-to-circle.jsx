import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vfl9ap7ft.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vfl9ap7ft"/>`,
		"fallback": "qingicon:recycle-circle-to-circle",
	});
}

export default Component;
