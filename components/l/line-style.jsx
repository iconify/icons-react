import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vpzsiyo4f.css';
import '../../css/f/fhv_gk9_q.css';
import '../../css/x/xkqax29hx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="vpzsiyo4f"/><path class="fhv_gk9_q"/><path class="xkqax29hx"/></g>`,
		"fallback": "kubai-line:line-style",
	});
}

export default Component;
