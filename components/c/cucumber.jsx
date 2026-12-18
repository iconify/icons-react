import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/ah30wfbuw.css';
import '../../css/q/qwu_fxl2y.css';
import '../../css/z/zl_806o8f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ah30wfbuw"/><circle class="qwu_fxl2y"/><circle class="zl_806o8f"/></g>`,
		"fallback": "nodo:cucumber",
	});
}

export default Component;
