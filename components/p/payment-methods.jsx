import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p9rentzmr.css';
import '../../css/b/b--lwlfyo.css';
import '../../css/c/co-hy32nf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p9rentzmr"/><line x1="2.5" x2="18.5" y1="7.5" y2="7.5"/><circle class="b--lwlfyo"/><path class="co-hy32nf"/></g>`,
		"fallback": "nodo:payment-methods",
	});
}

export default Component;
