import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fv8koeg2d.css';
import '../../css/n/n52mgrb1s.css';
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
		"content": `<g class="hntgybcog"><path class="fv8koeg2d"/><g class="n52mgrb1s"><path class="m99-2_boa"/><path class="k-kwsetci"/></g></g>`,
		"fallback": "fmicon:mouse-twotone",
	});
}

export default Component;
