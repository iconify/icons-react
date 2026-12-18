import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/g/g3d6scb3j.css';
import '../../css/s/s8nse1beg.css';
import '../../css/j/j677e8duk.css';
import '../../css/q/qd32mlfkc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="g3d6scb3j"/><path class="s8nse1beg"/><path class="j677e8duk"/><path class="qd32mlfkc"/></g>`,
		"fallback": "biskit:bar-chart-grow-2",
	});
}

export default Component;
