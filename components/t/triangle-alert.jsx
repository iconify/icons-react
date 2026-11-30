import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vbladw8tm.css';
import '../../css/h/heiso_-7n.css';
import '../../css/m/m6jbombcx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="vbladw8tm"/><path class="heiso_-7n"/><path class="m6jbombcx"/></g>`,
		"fallback": "kubai-line:triangle-alert",
	});
}

export default Component;
