import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/o2uci9bxe.css';
import '../../css/m/myl6tccpd.css';
import '../../css/o/oq_zxfbcx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="o2uci9bxe"/><path class="myl6tccpd"/><path class="oq_zxfbcx"/></g>`,
		"fallback": "kineticons:axe-filled",
	});
}

export default Component;
