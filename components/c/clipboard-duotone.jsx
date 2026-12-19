import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/e/ef3dv1b0h.css';
import '../../css/x/xjk7mj0_v.css';
import '../../css/z/zf2q8w-qb.css';
import '../../css/z/z5m4ub6ol.css';
import '../../css/v/vo0x66bug.css';
import '../../css/a/a5pvqlz5o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ef3dv1b0h"/><path class="xjk7mj0_v"/><path class="zf2q8w-qb"/></g><path class="z5m4ub6ol"/><path class="vo0x66bug"/><path class="a5pvqlz5o"/></g>`,
		"fallback": "fmicon:clipboard-duotone",
	});
}

export default Component;
