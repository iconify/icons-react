import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vbrll6dor.css';
import '../../css/u/uul5lobil.css';
import '../../css/w/w4zv2r9ny.css';
import '../../css/k/kcuxw-eml.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vbrll6dor"/><path class="uul5lobil"/><path class="w4zv2r9ny"/><path class="kcuxw-eml"/></g>`,
		"fallback": "fmicon:chart-4-broken",
	});
}

export default Component;
