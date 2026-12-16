import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/ddvgu8bvv.css';
import '../../css/r/ryfcgmbhz.css';
import '../../css/c/cbju2bbqf.css';
import '../../css/j/jtvpqy0bd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ddvgu8bvv"><path class="ryfcgmbhz"/><path class="cbju2bbqf"/><path class="jtvpqy0bd"/></g>`,
		"fallback": "hugeicons:dashboard-square-edit",
	});
}

export default Component;
