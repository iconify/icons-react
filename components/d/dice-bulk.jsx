import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qq1xaabtz.css';
import '../../css/n/ns598pijq.css';
import '../../css/q/q31gi4bbj.css';
import '../../css/o/oc455qnfz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qq1xaabtz"/><path class="ns598pijq"/><path class="q31gi4bbj"/><path class="oc455qnfz"/></g>`,
		"fallback": "fmicon:dice-bulk",
	});
}

export default Component;
