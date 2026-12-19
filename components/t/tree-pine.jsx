import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vxd_1ab3u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vxd_1ab3u"/>`,
		"fallback": "qingicon:tree-pine",
	});
}

export default Component;
