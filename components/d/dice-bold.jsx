import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fng6irbns.css';
import '../../css/n/ns598pijq.css';
import '../../css/q/q31gi4bbj.css';
import '../../css/o/oc455qnfz.css';
import '../../css/f/ft5dv1b6b.css';
import '../../css/a/aede1vp7h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<mask id="SVGNLMN6c5o" width="24" height="24" x="0" y="0" maskUnits="userSpaceOnUse"><rect class="fng6irbns"/><path class="ns598pijq"/><path class="q31gi4bbj"/><path class="oc455qnfz"/></mask><g mask="url(#SVGNLMN6c5o)" class="ft5dv1b6b"><path class="aede1vp7h"/></g>`,
		"fallback": "fmicon:dice-bold",
	});
}

export default Component;
