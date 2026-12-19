import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/p/pjpjzh7ud.css';
import '../../css/v/vccy1p-tv.css';
import '../../css/h/hs1wfsb-y.css';
import '../../css/f/f5xvc1b6g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="pjpjzh7ud"/><path class="vccy1p-tv"/></g><path class="hs1wfsb-y"/><path class="f5xvc1b6g"/></g>`,
		"fallback": "fmicon:medal-duotone",
	});
}

export default Component;
