import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h9qe0ib-l.css';
import '../../css/q/q4revyxfv.css';
import '../../css/y/yyq0d20mu.css';
import '../../css/j/jp6q1gb1v.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="h9qe0ib-l"/><path class="q4revyxfv"/><path class="yyq0d20mu"/><path class="jp6q1gb1v"/></g>`,
		"fallback": "kubai-duotone:radar",
	});
}

export default Component;
