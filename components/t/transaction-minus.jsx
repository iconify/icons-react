import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q4jw1c9az.css';
import '../../css/j/jym8czfuy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="q4jw1c9az"/><path class="jym8czfuy"/></g>`,
		"fallback": "fmicon:transaction-minus",
	});
}

export default Component;
