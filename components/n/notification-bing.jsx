import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/g/g0tu8r23r.css';
import '../../css/e/ennd66bbh.css';
import '../../css/s/soe324bta.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="g0tu8r23r"/><path class="ennd66bbh"/><path class="soe324bta"/></g>`,
		"fallback": "fmicon:notification-bing",
	});
}

export default Component;
