import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/t/te-6234vc.css';
import '../../css/r/r8kiguxos.css';
import '../../css/r/re9_e8bqp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="te-6234vc"/><path class="r8kiguxos"/><path class="re9_e8bqp"/></g>`,
		"fallback": "biskit:more-horizontal",
	});
}

export default Component;
