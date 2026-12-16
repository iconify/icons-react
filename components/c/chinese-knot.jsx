import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/h/hno24cb2k.css';
import '../../css/h/hrrup48hv.css';
import '../../css/r/rhx_p8bhh.css';
import '../../css/r/r0rldgi6z.css';
import '../../css/l/lb69o9tpb.css';
import '../../css/e/exqnwxq7x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="hno24cb2k wm-shadow"/><path class="hrrup48hv"/><path class="rhx_p8bhh wm-a"/><path class="r0rldgi6z wm-a"/><path class="lb69o9tpb"/><path class="exqnwxq7x wm-a"/></g>`,
		"fallback": "withicons-retro:chinese-knot",
	});
}

export default Component;
