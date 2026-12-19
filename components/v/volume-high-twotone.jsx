import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/j/j6t2hobtv.css';
import '../../css/l/lhib9m7ei.css';
import '../../css/m/mn29bxbha.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="j6t2hobtv"/><path class="lhib9m7ei"/><path class="mn29bxbha"/></g>`,
		"fallback": "fmicon:volume-high-twotone",
	});
}

export default Component;
