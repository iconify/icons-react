import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/zzbw80nge.css';
import '../../css/e/esrs6gbae.css';
import '../../css/o/ov3egc4gp.css';
import '../../css/t/t3bxpc1ys.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="zzbw80nge"/><path class="esrs6gbae"/><path class="ov3egc4gp"/><path class="t3bxpc1ys"/></g>`,
		"fallback": "kubai-line:wifi",
	});
}

export default Component;
