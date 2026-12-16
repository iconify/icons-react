import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/se-jdubva.css';
import '../../css/s/s_-pptbwx.css';
import '../../css/q/q-55d_bvt.css';
import '../../css/y/y6vmehx8b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="se-jdubva"/><path class="s_-pptbwx wm-s"/><path class="q-55d_bvt"/><path class="wm-a y6vmehx8b"/></g>`,
		"fallback": "withicons:tickets-plane-duo",
	});
}

export default Component;
