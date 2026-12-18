import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bp81tjbhg.css';
import '../../css/j/jt2hffkcr.css';
import '../../css/o/ova3qlp5y.css';
import '../../css/q/qk9wdhg8h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bp81tjbhg"/><circle class="jt2hffkcr"/><circle class="ova3qlp5y"/><path class="qk9wdhg8h"/></g>`,
		"fallback": "nodo:gpu",
	});
}

export default Component;
