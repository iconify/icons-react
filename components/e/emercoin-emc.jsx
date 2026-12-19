import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/u/ub_jo-bpk.css';
import '../../css/n/n-uxdmbdd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="ey-iqibqg"/><path class="ub_jo-bpk"/><path class="n-uxdmbdd"/></g>`,
		"fallback": "fmicon:emercoin-emc",
	});
}

export default Component;
