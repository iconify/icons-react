import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/m-94gpuqv.css';
import '../../css/p/pamty9byb.css';
import '../../css/t/trsgbbb3u.css';
import '../../css/c/c6zc9-udu.css';
import '../../css/v/vdcorfb6s.css';
import '../../css/h/h5aasnoaq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="m-94gpuqv"/><path class="pamty9byb"/><path class="trsgbbb3u"/><path class="c6zc9-udu"/><path class="vdcorfb6s"/><path class="h5aasnoaq"/></g>`,
		"fallback": "kineticons:ear-off-duotone",
	});
}

export default Component;
