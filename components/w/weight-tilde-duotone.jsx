import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rl_p2s3kc.css';
import '../../css/c/cg23_2b5x.css';
import '../../css/p/pkbag3bdl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="rl_p2s3kc"/><path class="cg23_2b5x"/><path class="rl_p2s3kc"/><path class="pkbag3bdl"/><path class="cg23_2b5x"/></g>`,
		"fallback": "kineticons:weight-tilde-duotone",
	});
}

export default Component;
