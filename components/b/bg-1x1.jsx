import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/erzf03bmv.css';
import '../../css/y/yx319rbsk.css';
import '../../css/h/hcj7zv6_q.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="erzf03bmv"/><path class="yx319rbsk"/><path class="hcj7zv6_q"/>`,
		"fallback": "flag:bg-1x1",
	});
}

export default Component;
