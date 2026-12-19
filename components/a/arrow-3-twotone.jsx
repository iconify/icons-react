import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/p/p_36jbchh.css';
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
		"content": `<g class="hntgybcog"><g class="n52mgrb1s"><path class="p_36jbchh"/><path class="qfhmwlbfe"/></g><path class="e5c-2e9jc"/><path class="mu6ocrb6i"/></g>`,
		"fallback": "fmicon:arrow-3-twotone",
	});
}

export default Component;
