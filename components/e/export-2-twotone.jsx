import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lhyx2vbqt.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/x/xp_sz3boq.css';
import '../../css/f/fn12kfotr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lhyx2vbqt"/><g class="n52mgrb1s"><path class="xp_sz3boq"/><path class="fn12kfotr"/></g></g>`,
		"fallback": "fmicon:export-2-twotone",
	});
}

export default Component;
