import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vbrll6dor.css';
import '../../css/u/uul5lobil.css';
import '../../css/q/q9e5kygob.css';
import '../../css/k/kcuxw-eml.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vbrll6dor"/><path class="uul5lobil"/><path class="q9e5kygob"/><path class="kcuxw-eml"/></g>`,
		"fallback": "fmicon:chart-4",
	});
}

export default Component;
