import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/z/zvrbskxss.css';
import '../../css/h/hlavmiexm.css';
import '../../css/w/w5r0y6tec.css';
import '../../css/c/c_nj5xbbx.css';
import '../../css/g/gccur_bew.css';
import '../../css/b/bznux0bfb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="zvrbskxss"/><path class="hlavmiexm"/><path class="w5r0y6tec"/></g><path class="c_nj5xbbx"/><path class="gccur_bew"/><path class="bznux0bfb"/></g>`,
		"fallback": "fmicon:convert-duotone",
	});
}

export default Component;
