import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pfuc8x-4y.css';
import '../../css/y/ybdv5pk5z.css';
import '../../css/x/xv_prcb9p.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pfuc8x-4y"/><path class="ybdv5pk5z"/><path class="xv_prcb9p"/>`,
		"fallback": "selfhst:gluetun-dark",
	});
}

export default Component;
