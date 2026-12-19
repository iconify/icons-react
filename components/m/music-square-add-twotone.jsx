import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/obf-q0pgs.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/m/mops0tbnz.css';
import '../../css/v/vg3lo64sd.css';
import '../../css/i/iyo_lub5b.css';
import '../../css/e/ezb3n0b5y.css';
import '../../css/q/qa-o63bmg.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/g/gcod9ensb.css';
import '../../css/y/yovvtfbbw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="obf-q0pgs"/><g class="n52mgrb1s"><path class="mops0tbnz"/><path class="vg3lo64sd"/><path class="iyo_lub5b"/><path class="ezb3n0b5y"/></g><path class="qa-o63bmg"/><g class="fj-6xh4wb"><path class="gcod9ensb"/><path class="yovvtfbbw"/></g></g>`,
		"fallback": "fmicon:music-square-add-twotone",
	});
}

export default Component;
