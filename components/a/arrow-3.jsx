import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q5zgm5bfv.css';
import '../../css/q/qfhmwlbfe.css';
import '../../css/e/e5c-2e9jc.css';
import '../../css/m/mu6ocrb6i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="q5zgm5bfv"/><path class="qfhmwlbfe"/><path class="e5c-2e9jc"/><path class="mu6ocrb6i"/></g>`,
		"fallback": "fmicon:arrow-3",
	});
}

export default Component;
