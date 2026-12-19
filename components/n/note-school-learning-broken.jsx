import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mpm2foxat.css';
import '../../css/m/mkt34odrg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mpm2foxat"/><path class="mkt34odrg"/></g>`,
		"fallback": "fmicon:note-school-learning-broken",
	});
}

export default Component;
