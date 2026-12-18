import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dzpl5nbvr.css';
import '../../css/x/x5dhqgrmg.css';
import '../../css/d/d1e7m7nar.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dzpl5nbvr"/><path class="x5dhqgrmg"/><path class="d1e7m7nar"/></g>`,
		"fallback": "nodo:shuffle",
	});
}

export default Component;
