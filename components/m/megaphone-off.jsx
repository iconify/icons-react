import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/muu435j6q.css';
import '../../css/y/ya-5w70-p.css';
import '../../css/q/qr4ochb5c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="muu435j6q wm-k"/><path class="wm-a ya-5w70-p"/><path class="qr4ochb5c wm-s"/></g>`,
		"fallback": "withicons:megaphone-off",
	});
}

export default Component;
