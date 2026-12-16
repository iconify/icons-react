import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/u/udso0hb8y.css';
import '../../css/u/uqdwaxuxs.css';
import '../../css/b/bglb_-bwd.css';
import '../../css/n/nsejdyb3z.css';
import '../../css/v/vfxl1ibiy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="udso0hb8y wm-k"/><path class="uqdwaxuxs wm-k"/><path class="bglb_-bwd wm-s"/><path class="nsejdyb3z"/><path class="vfxl1ibiy wm-s"/></g>`,
		"fallback": "withicons-bauhaus:image-minus",
	});
}

export default Component;
