import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u1_pte0mw.css';
import '../../css/r/r9o_dwbqe.css';
import '../../css/i/irhz7wbcz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u1_pte0mw"/><line x1="9" x2="15" y1="8.5" y2="8.5"/><path class="r9o_dwbqe"/><line x1="15" x2="9" y1="15.5" y2="15.5"/><path class="irhz7wbcz"/></g>`,
		"fallback": "nodo:refactor",
	});
}

export default Component;
