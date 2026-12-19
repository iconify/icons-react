import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/l72_67bvi.css';
import '../../css/r/r9k3ijbww.css';
import '../../css/c/cnpwz0bsg.css';
import '../../css/v/vagagtm_r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="l72_67bvi"/><path class="r9k3ijbww"/><path class="cnpwz0bsg"/><path class="vagagtm_r"/></g>`,
		"fallback": "fmicon:heart-remove-outline",
	});
}

export default Component;
