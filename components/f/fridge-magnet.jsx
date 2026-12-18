import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nh234736g.css';
import '../../css/r/r_xut_46i.css';
import '../../css/f/fjgl5vr4l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="nh234736g"/><line x1="7.5" x2="7.5" y1="5.75" y2="9.75"/><path class="r_xut_46i"/><path class="fjgl5vr4l"/></g>`,
		"fallback": "nodo:fridge-magnet",
	});
}

export default Component;
