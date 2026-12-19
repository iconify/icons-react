import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m5b1pvzzl.css';
import '../../css/c/cxy4f1bbb.css';
import '../../css/x/xa7dyxfjg.css';
import '../../css/g/gesvnwbjk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m5b1pvzzl"/><path class="cxy4f1bbb"/><path class="xa7dyxfjg"/><path class="gesvnwbjk"/></g>`,
		"fallback": "fmicon:element-3-twotone",
	});
}

export default Component;
