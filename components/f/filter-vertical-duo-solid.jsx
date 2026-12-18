import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xoydju76y.css';
import '../../css/k/knuav3b3a.css';
import '../../css/e/e2ykreb0n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xoydju76y"/><path class="knuav3b3a"/><path class="e2ykreb0n"/>`,
		"fallback": "pikaicons:filter-vertical-duo-solid",
	});
}

export default Component;
