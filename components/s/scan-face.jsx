import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yx5_-xbhe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yx5_-xbhe"/>`,
		"fallback": "qingicon:scan-face",
	});
}

export default Component;
