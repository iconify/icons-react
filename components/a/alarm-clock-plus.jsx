import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/p/p53ldjb5a.css';
import '../../css/m/mf9tvfbkd.css';
import '../../css/a/ay9036bmz.css';
import '../../css/a/av607wbae.css';
import '../../css/z/zt-bemslz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="p53ldjb5a wm-shadow"/><path class="mf9tvfbkd wm-shadow"/><path class="ay9036bmz"/><path class="av607wbae"/><path class="wm-s zt-bemslz"/></g>`,
		"fallback": "withicons-brutal:alarm-clock-plus",
	});
}

export default Component;
