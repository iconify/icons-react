import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/e/eb98llbrl.css';
import '../../css/z/zwkf802di.css';
import '../../css/y/y0izbhr1n.css';
import '../../css/v/vf8a02bkv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="eb98llbrl wm-shadow"/><path class="zwkf802di"/><path class="wm-shine y0izbhr1n"/><path class="vf8a02bkv"/></g>`,
		"fallback": "withicons-retro:ladybug",
	});
}

export default Component;
