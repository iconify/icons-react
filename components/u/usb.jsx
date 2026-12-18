import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xf23byb-r.css';
import '../../css/d/dsgbmqbbg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="xf23byb-r"/><path class="dsgbmqbbg"/><line x1="10.5" x2="10.5" y1="5.75" y2="6.25"/><line x1="13.5" x2="13.5" y1="5.75" y2="6.25"/></g>`,
		"fallback": "nodo:usb",
	});
}

export default Component;
