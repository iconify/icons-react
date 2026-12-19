import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/q/q6jngzbaq.css';
import '../../css/o/o8036_beh.css';
import '../../css/c/cgo5e-bwh.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><g class="q6jngzbaq"><path class="o8036_beh"/><path class="cgo5e-bwh"/></g><path class="ey-iqibqg"/></g>`,
		"fallback": "fmicon:aave-aave-twotone",
	});
}

export default Component;
