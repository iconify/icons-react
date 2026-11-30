import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lxsr0dfah.css';
import '../../css/s/sqfdws_dg.css';
import '../../css/g/gu1dd9bid.css';
import '../../css/z/z_2i96p2g.css';
import '../../css/q/qta1z3weh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="lxsr0dfah"/><path class="sqfdws_dg"/><path class="gu1dd9bid"/><path class="z_2i96p2g"/><path class="sqfdws_dg"/><path class="qta1z3weh"/></g>`,
		"fallback": "kineticons:image-minus-duotone",
	});
}

export default Component;
