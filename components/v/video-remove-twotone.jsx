import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xffb0pbvs.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/j/j4chd6zrg.css';
import '../../css/p/p2-3a0fmk.css';
import '../../css/i/i8m5rhb5x.css';
import '../../css/w/wziylnqee.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/r/rqf8ly68e.css';
import '../../css/z/zz34i0viy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xffb0pbvs"/><g class="n52mgrb1s"><path class="j4chd6zrg"/><path class="p2-3a0fmk"/><path class="i8m5rhb5x"/></g><path class="wziylnqee"/><g class="fj-6xh4wb"><path class="rqf8ly68e"/><path class="zz34i0viy"/></g></g>`,
		"fallback": "fmicon:video-remove-twotone",
	});
}

export default Component;
