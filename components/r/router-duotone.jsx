import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/asi6h5wiw.css';
import '../../css/i/iqo45icyk.css';
import '../../css/n/ng3pptk7t.css';
import '../../css/z/zrsj1cc7l.css';
import '../../css/f/fz021w6rm.css';
import '../../css/g/g474xzbms.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="asi6h5wiw"/><path class="asi6h5wiw"/><path class="iqo45icyk"/><path class="ng3pptk7t"/><path class="zrsj1cc7l"/><path class="fz021w6rm"/><path class="g474xzbms"/></g>`,
		"fallback": "kineticons:router-duotone",
	});
}

export default Component;
