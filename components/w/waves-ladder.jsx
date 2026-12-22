import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/n/ne6d3sbuz.css';
import '../../css/z/z21b79ahq.css';
import '../../css/e/ex5_2mb8x.css';
import '../../css/k/k1tc2zbco.css';
import '../../css/e/e9nww60js.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="ne6d3sbuz"/><path class="z21b79ahq"/><path class="ex5_2mb8x"/><path class="k1tc2zbco"/><path class="e9nww60js"/></g>`,
		"fallback": "matita:waves-ladder",
	});
}

export default Component;
