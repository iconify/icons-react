import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j2iy-7_xm.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lsyu_dbev.css';
import '../../css/y/yqin_fv1h.css';
import '../../css/c/cw2ofabze.css';
import '../../css/y/yi7mi8bde.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j2iy-7_xm secondary"/><g class="dt0cm9dhy primary"><path class="lsyu_dbev"/><path class="yqin_fv1h"/><path class="cw2ofabze"/><path class="yi7mi8bde"/></g>`,
		"fallback": "iconaut:outlet-type-h-duo",
	});
}

export default Component;
