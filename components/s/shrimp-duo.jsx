import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c8d-1dxbo.css';
import '../../css/q/qvwh1lpav.css';
import '../../css/c/cgvqwnibi.css';
import '../../css/z/z8ecqj4oo.css';
import '../../css/q/qs55lhxfw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="c8d-1dxbo wm-k"/><path class="qvwh1lpav wm-a"/><path class="cgvqwnibi wm-k"/><path class="wm-a z8ecqj4oo"/><path class="qs55lhxfw wm-k"/></g>`,
		"fallback": "withicons:shrimp-duo",
	});
}

export default Component;
