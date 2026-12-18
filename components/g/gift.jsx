import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/l/l-t8ute4j.css';
import '../../css/g/g1plioj9z.css';
import '../../css/o/o2ri8ei3i.css';
import '../../css/u/uahd57rbb.css';
import '../../css/q/q9b0gcbis.css';
import '../../css/v/vuq_kobue.css';
import '../../css/z/zphtckb1h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="l-t8ute4j"/><path class="g1plioj9z"/><path class="o2ri8ei3i"/><path class="uahd57rbb"/><path class="q9b0gcbis"/><path class="vuq_kobue"/><path class="zphtckb1h"/></g>`,
		"fallback": "biskit:gift",
	});
}

export default Component;
