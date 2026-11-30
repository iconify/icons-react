import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/d3pa06bga.css';
import '../../css/f/f-q3w0bet.css';
import '../../css/g/ghf2zyulc.css';
import '../../css/z/zdh1-bvhv.css';
import '../../css/i/i2r8vjb1n.css';
import '../../css/l/l5k7mfbhy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="d3pa06bga"/><path class="f-q3w0bet"/><path class="ghf2zyulc"/><path class="zdh1-bvhv"/><path class="i2r8vjb1n"/><path class="l5k7mfbhy"/></g>`,
		"fallback": "kineticons:languages",
	});
}

export default Component;
