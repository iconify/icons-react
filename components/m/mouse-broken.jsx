import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jv_xavhxe.css';
import '../../css/m/m99-2_boa.css';
import '../../css/k/k-kwsetci.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jv_xavhxe"/><path class="m99-2_boa"/><path class="k-kwsetci"/></g>`,
		"fallback": "fmicon:mouse-broken",
	});
}

export default Component;
