import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/uw_qptfgg.css';
import '../../css/k/kqp2gf0wi.css';
import '../../css/o/oc-ugbcyv.css';
import '../../css/p/p6-qjqtrw.css';
import '../../css/p/pkpb31bsh.css';
import '../../css/q/q61a0ccdn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="uw_qptfgg"/><path class="kqp2gf0wi"/><path class="oc-ugbcyv"/><path class="p6-qjqtrw"/><path class="pkpb31bsh"/><path class="q61a0ccdn"/></g>`,
		"fallback": "fmicon:cake-bulk",
	});
}

export default Component;
