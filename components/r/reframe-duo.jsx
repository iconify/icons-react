import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mwzevv9vx.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vg_nk-z6h.css';
import '../../css/r/rb2ls8djc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mwzevv9vx secondary"/><g class="dt0cm9dhy primary"><path class="vg_nk-z6h"/><path class="rb2ls8djc"/></g>`,
		"fallback": "iconaut:reframe-duo",
	});
}

export default Component;
