import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kxyw5nu0c.css';
import '../../css/h/ho7dvbcuz.css';
import '../../css/b/bqik27bxa.css';
import '../../css/o/o_g4_hdly.css';
import '../../css/h/h5aasnoaq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="kxyw5nu0c"/><path class="ho7dvbcuz"/><path class="bqik27bxa"/><path class="o_g4_hdly"/><path class="h5aasnoaq"/></g>`,
		"fallback": "kineticons:bean-off-duotone",
	});
}

export default Component;
