import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e8xq3fwvy.css';
import '../../css/s/sm1rdbb1m.css';
import '../../css/d/dg33mi20g.css';
import '../../css/j/jlvwuwbyu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="e8xq3fwvy"/><path class="sm1rdbb1m"/><path class="dg33mi20g"/><path class="jlvwuwbyu"/></g>`,
		"fallback": "fmicon:forward-10-seconds",
	});
}

export default Component;
