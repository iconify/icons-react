import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pj1qzib-w.css';
import '../../css/x/xq4gg9brb.css';
import '../../css/t/t1-xy0bsv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="pj1qzib-w"/><path class="xq4gg9brb"/><line x1="6.75" x2="6.75" y1="13" y2="17.5"/><line x1="10.75" x2="10.75" y1="13" y2="17.5"/><line x1="18.5" x2="18.5" y1="3" y2="15"/><path class="t1-xy0bsv"/><line x1="15.75" x2="21.25" y1="20.5" y2="20.5"/></g>`,
		"fallback": "nodo:bag-drop",
	});
}

export default Component;
