import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/d/d7wtf_bxl.css';
import '../../css/g/gznybob9a.css';
import '../../css/q/q_i0v7buq.css';
import '../../css/q/qe6b2c90a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="d7wtf_bxl wm-k"/><path class="gznybob9a wm-k"/><path class="q_i0v7buq wm-k"/><path class="qe6b2c90a wm-a"/></g>`,
		"fallback": "withicons-anime:mehndi-hand",
	});
}

export default Component;
