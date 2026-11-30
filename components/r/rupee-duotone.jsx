import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/ju509vbau.css';
import '../../css/a/awe-hivvt.css';
import '../../css/u/uh7yxk_1c.css';
import '../../css/v/vdv4rbi6f.css';
import '../../css/i/ivc0p9bus.css';
import '../../css/f/f8gsx7b5s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ju509vbau"/><path class="awe-hivvt"/><path class="uh7yxk_1c"/><path class="vdv4rbi6f"/><path class="ivc0p9bus"/><path class="f8gsx7b5s"/></g>`,
		"fallback": "kineticons:rupee-duotone",
	});
}

export default Component;
