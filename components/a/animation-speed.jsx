import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gx-_jdb0e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gx-_jdb0e"/>`,
		"fallback": "qingicon:animation-speed",
	});
}

export default Component;
