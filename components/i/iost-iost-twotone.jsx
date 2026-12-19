import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/b/b6f3pkkga.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/x/x12_yobzw.css';
import '../../css/f/febui2q6m.css';
import '../../css/l/l981j0bcs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="b6f3pkkga"/><g class="n52mgrb1s"><path class="x12_yobzw"/><path class="febui2q6m"/><path class="l981j0bcs"/></g></g>`,
		"fallback": "fmicon:iost-iost-twotone",
	});
}

export default Component;
