import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c3b96qjhw.css';
import '../../css/k/kuzwycc-h.css';
import '../../css/v/vp3_m3b5w.css';
import '../../css/j/jet0u9p7c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="c3b96qjhw"/><path class="kuzwycc-h wm-a"/><path class="vp3_m3b5w"/><path class="jet0u9p7c wm-a"/></g>`,
		"fallback": "withicons:file-box-duo",
	});
}

export default Component;
