import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/l/l86mwbcyl.css';
import '../../css/v/vgdfj-0zd.css';
import '../../css/g/g0q1shb7i.css';
import '../../css/c/c7ccjpk-r.css';
import '../../css/k/k2vu64b8q.css';
import '../../css/a/a5q-fjd-o.css';
import '../../css/o/oz5wy6bop.css';
import '../../css/l/l99r8bc-f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="l86mwbcyl"/><path class="vgdfj-0zd"/><path class="g0q1shb7i"/><path class="c7ccjpk-r"/></g><path class="k2vu64b8q"/><path class="a5q-fjd-o"/><path class="oz5wy6bop"/><path class="l99r8bc-f"/></g>`,
		"fallback": "fmicon:recovery-convert-duotone",
	});
}

export default Component;
