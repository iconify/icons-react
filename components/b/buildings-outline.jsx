import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/oc9d-0bxv.css';
import '../../css/z/zgzx-hbig.css';
import '../../css/o/onxkhw-0e.css';
import '../../css/d/dz3iuuw0t.css';
import '../../css/z/zzuf16b5a.css';
import '../../css/f/fsf5csb3d.css';
import '../../css/b/b_z5y2_ry.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="oc9d-0bxv"/><path class="zgzx-hbig"/><path class="onxkhw-0e"/><path class="dz3iuuw0t"/><path class="zzuf16b5a"/><path class="fsf5csb3d"/><path class="b_z5y2_ry"/></g>`,
		"fallback": "fmicon:buildings-outline",
	});
}

export default Component;
