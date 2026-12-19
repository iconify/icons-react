import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wv36j2pfs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wv36j2pfs"/>`,
		"fallback": "qingicon:chevron-wide-down-l",
	});
}

export default Component;
