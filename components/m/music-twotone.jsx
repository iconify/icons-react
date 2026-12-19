import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dbhcfcbsq.css';
import '../../css/r/rsjw6-9_o.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/y/yxggep-rz.css';
import '../../css/b/bj1wk2bka.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dbhcfcbsq"/><path class="rsjw6-9_o"/><g class="n52mgrb1s"><path class="yxggep-rz"/><path class="bj1wk2bka"/></g></g>`,
		"fallback": "fmicon:music-twotone",
	});
}

export default Component;
