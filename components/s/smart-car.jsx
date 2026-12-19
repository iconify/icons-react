import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uho4pwb5p.css';
import '../../css/h/hsi4seb_v.css';
import '../../css/b/b_9kaxbld.css';
import '../../css/s/sy8zfw2sk.css';
import '../../css/p/p-tvqt90a.css';
import '../../css/g/gwer3nb6s.css';
import '../../css/x/x3gy-vbcc.css';
import '../../css/g/g8s4hgq3c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uho4pwb5p"/><path class="hsi4seb_v"/><path class="b_9kaxbld"/><path class="sy8zfw2sk"/><path class="p-tvqt90a"/><path class="gwer3nb6s"/><path class="x3gy-vbcc"/><path class="g8s4hgq3c"/></g>`,
		"fallback": "fmicon:smart-car",
	});
}

export default Component;
