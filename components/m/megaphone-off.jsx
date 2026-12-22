import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/wb7nd8yez.css';
import '../../css/e/ez0p2gyzu.css';
import '../../css/t/t6ffbcc9y.css';
import '../../css/i/icr1lg3ao.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="wb7nd8yez"/><path class="ez0p2gyzu"/><path class="t6ffbcc9y"/><path class="icr1lg3ao"/></g>`,
		"fallback": "matita:megaphone-off",
	});
}

export default Component;
