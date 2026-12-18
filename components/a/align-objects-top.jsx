import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m090ocbzv.css';
import '../../css/t/t83-j3b_m.css';
import '../../css/p/phbr5ac3j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m090ocbzv"/><path class="t83-j3b_m"/><path class="phbr5ac3j"/></g>`,
		"fallback": "biskit:align-objects-top",
	});
}

export default Component;
