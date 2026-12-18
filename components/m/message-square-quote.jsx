import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/a/amjgkacda.css';
import '../../css/h/h8daeab-c.css';
import '../../css/v/vi-if-pjr.css';
import '../../css/p/p367flesz.css';
import '../../css/l/lj10pgm_v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="amjgkacda"/><path class="h8daeab-c"/><path class="vi-if-pjr"/><path class="p367flesz"/><path class="lj10pgm_v"/></g>`,
		"fallback": "kubai-line:message-square-quote",
	});
}

export default Component;
