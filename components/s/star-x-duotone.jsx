import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/x1ntfp0vq.css';
import '../../css/e/elx628l_h.css';
import '../../css/o/onbigxyax.css';
import '../../css/q/qbn9m0k8x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="x1ntfp0vq"/><path class="elx628l_h"/><path class="onbigxyax"/><path class="qbn9m0k8x"/></g>`,
		"fallback": "kineticons:star-x-duotone",
	});
}

export default Component;
