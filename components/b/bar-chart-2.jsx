import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/g/g3d6scb3j.css';
import '../../css/l/l__8w_j2y.css';
import '../../css/x/x6uil5b-c.css';
import '../../css/p/ppuc-ijfw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="g3d6scb3j"/><path class="l__8w_j2y"/><path class="x6uil5b-c"/><path class="ppuc-ijfw"/></g>`,
		"fallback": "biskit:bar-chart-2",
	});
}

export default Component;
