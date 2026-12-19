import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/t/t3ymkh-rq.css';
import '../../css/r/r6sgxfbrf.css';
import '../../css/y/y96oz7b2r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ey-iqibqg"/><path class="t3ymkh-rq"/><path class="r6sgxfbrf"/><path class="y96oz7b2r"/></g>`,
		"fallback": "fmicon:discount-circle-twotone",
	});
}

export default Component;
