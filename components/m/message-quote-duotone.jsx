import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zistk-b0s.css';
import '../../css/e/e84ca_bra.css';
import '../../css/l/l6vr66box.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="zistk-b0s"/><path class="e84ca_bra"/><path class="zistk-b0s"/><path class="l6vr66box"/></g>`,
		"fallback": "kineticons:message-quote-duotone",
	});
}

export default Component;
