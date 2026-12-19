import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z_isfdciy.css';
import '../../css/e/el3xd7brk.css';
import '../../css/m/mvx2gt37q.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/m/m9yu2wbeu.css';
import '../../css/d/dhyjslbee.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="z_isfdciy"/><path class="el3xd7brk"/><path class="mvx2gt37q"/><g class="n52mgrb1s"><path class="m9yu2wbeu"/><path class="dhyjslbee"/></g></g>`,
		"fallback": "fmicon:hierarchy-2-twotone",
	});
}

export default Component;
