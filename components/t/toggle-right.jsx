import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/d/diaa925yf.css';
import '../../css/u/u6198gbpw.css';
import '../../css/a/a1a_zzbct.css';
import '../../css/v/vbjejdbwb.css';
import '../../css/h/hwf0jqgpu.css';
import '../../css/i/iv3ejnkns.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="diaa925yf wm-shadow"/><path class="u6198gbpw wm-shadow"/><path class="a1a_zzbct"/><path class="vbjejdbwb"/><path class="hwf0jqgpu"/><path class="iv3ejnkns wm-s"/></g>`,
		"fallback": "withicons-brutal:toggle-right",
	});
}

export default Component;
