import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oopcznbsk.css';
import '../../css/x/xnnvc-b5p.css';
import '../../css/n/nbps47b1j.css';
import '../../css/b/b_u37ccff.css';
import '../../css/m/mvf3ujpwf.css';
import '../../css/i/i8eeiac5l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="oopcznbsk wm-k"/><path class="wm-k xnnvc-b5p"/><path class="nbps47b1j wm-a"/><circle class="b_u37ccff wm-s"/><circle class="mvf3ujpwf wm-s"/><circle class="i8eeiac5l wm-s"/></g>`,
		"fallback": "withicons:holi-splash-duo",
	});
}

export default Component;
