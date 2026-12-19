import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xqdf08b9n.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/u/uq1opxbik.css';
import '../../css/o/o_ju5zbmo.css';
import '../../css/h/hfs2yibwm.css';
import '../../css/p/pr2ah-bhe.css';
import '../../css/e/el3xd7brk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xqdf08b9n"/><g class="n52mgrb1s"><path class="uq1opxbik"/><path class="o_ju5zbmo"/><path class="hfs2yibwm"/><path class="pr2ah-bhe"/></g><path class="el3xd7brk"/></g>`,
		"fallback": "fmicon:programming-arrows-twotone",
	});
}

export default Component;
