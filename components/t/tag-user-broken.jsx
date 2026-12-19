import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hq810v-7r.css';
import '../../css/e/e-qkllbsn.css';
import '../../css/o/oknpmnmvn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hq810v-7r"/><path class="e-qkllbsn"/><path class="oknpmnmvn"/></g>`,
		"fallback": "fmicon:tag-user-broken",
	});
}

export default Component;
