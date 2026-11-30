import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nity_-cbm.css';
import '../../css/y/yv0l18bcs.css';
import '../../css/l/lxv4hb_ve.css';
import '../../css/x/xhdllw1aw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="nity_-cbm"/><path class="yv0l18bcs"/><path class="lxv4hb_ve"/><path class="xhdllw1aw"/></g>`,
		"fallback": "kineticons:presentation-duotone",
	});
}

export default Component;
