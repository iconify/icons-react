import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qj7hwnbpr.css';
import '../../css/u/u6mxl_n-n.css';
import '../../css/p/p0uc235xz.css';
import '../../css/h/hokitthxg.css';
import '../../css/u/uvr7w96sn.css';
import '../../css/s/saycj3wxh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qj7hwnbpr"/><path class="u6mxl_n-n"/><path class="p0uc235xz"/><path class="hokitthxg"/><path class="uvr7w96sn"/><path class="saycj3wxh"/></g>`,
		"fallback": "kineticons:origami-duotone",
	});
}

export default Component;
