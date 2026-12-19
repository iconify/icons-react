import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/ms8nhdizv.css';
import '../../css/v/vccy1p-tv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ms8nhdizv"/><path class="vccy1p-tv"/></g>`,
		"fallback": "fmicon:medal-broken",
	});
}

export default Component;
