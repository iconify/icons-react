import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/z/z15eqwb2b.css';
import '../../css/m/m5b1pvzzl.css';
import '../../css/j/jbxlrgbvx.css';
import '../../css/g/gesvnwbjk.css';
import '../../css/p/prh_fx0xq.css';
import '../../css/p/pth853b1w.css';
import '../../css/e/et9-u9oar.css';
import '../../css/u/ucf7_fbnl.css';
import '../../css/b/bumg47f7u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="z15eqwb2b"/><path class="m5b1pvzzl"/><path class="jbxlrgbvx"/><path class="gesvnwbjk"/></g><path class="prh_fx0xq"/><path class="pth853b1w"/><path class="et9-u9oar"/><path class="ucf7_fbnl"/><path class="bumg47f7u"/></g>`,
		"fallback": "fmicon:element-plus-duotone",
	});
}

export default Component;
