import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kxbsrc3if.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kxbsrc3if"/>`,
		"fallback": "qingicon:window-user",
	});
}

export default Component;
