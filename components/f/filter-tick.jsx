import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gix5jsbvl.css';
import '../../css/m/mri6lwfqj.css';
import '../../css/t/tn02sabag.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gix5jsbvl"/><path class="mri6lwfqj"/><path class="tn02sabag"/></g>`,
		"fallback": "fmicon:filter-tick",
	});
}

export default Component;
