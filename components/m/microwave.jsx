import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rtum2dbvw.css';
import '../../css/b/b0yg--bzi.css';
import '../../css/a/aykz68b9z.css';
import '../../css/b/bwlgi5_ga.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="rtum2dbvw"/><rect class="b0yg--bzi"/><circle class="aykz68b9z"/><circle class="bwlgi5_ga"/><line x1="17" x2="18.5" y1="16" y2="16"/></g>`,
		"fallback": "nodo:microwave",
	});
}

export default Component;
