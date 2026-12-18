import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/j_hoqzhsg.css';
import '../../css/n/n90jsubdp.css';
import '../../css/e/ez-0vibuq.css';
import '../../css/h/hgmq58j-w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="j_hoqzhsg"/><path class="n90jsubdp"/><circle class="ez-0vibuq"/><path class="hgmq58j-w"/></g>`,
		"fallback": "nodo:banknote-check",
	});
}

export default Component;
