import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r-y5q0sdq.css';
import '../../css/s/s4yydeyec.css';
import '../../css/r/rytnqh4-o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r-y5q0sdq"/><path class="s4yydeyec"/><path class="rytnqh4-o"/></g>`,
		"fallback": "biskit:ai-search",
	});
}

export default Component;
