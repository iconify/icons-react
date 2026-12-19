import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/x/xw7403cql.css';
import '../../css/q/q-xocmaak.css';
import '../../css/e/ezb70ab4l.css';
import '../../css/q/q-ew-q4we.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ey-iqibqg"/><g class="n52mgrb1s"><path class="xw7403cql"/><path class="q-xocmaak"/><path class="ezb70ab4l"/><path class="q-ew-q4we"/></g></g>`,
		"fallback": "fmicon:refresh-circle-twotone",
	});
}

export default Component;
