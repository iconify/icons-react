import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gcoowpwtq.css';
import '../../css/q/qcqmk27gn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gcoowpwtq"/><path class="qcqmk27gn"/><path class="qcqmk27gn"/></g>`,
		"fallback": "fmicon:devices-bold",
	});
}

export default Component;
