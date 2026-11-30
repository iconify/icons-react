import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c438ceftc.css';
import '../../css/w/wveor6bwl.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/x/xb1v5rxjh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="c438ceftc"/><path class="wveor6bwl"/><path class="sxs-rfblv"/><path class="xb1v5rxjh"/></g>`,
		"fallback": "kineticons:pin-off",
	});
}

export default Component;
