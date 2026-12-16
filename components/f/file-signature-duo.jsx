import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c3b96qjhw.css';
import '../../css/z/z_3a89bee.css';
import '../../css/v/vp3_m3b5w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="c3b96qjhw"/><path class="wm-a z_3a89bee"/><path class="vp3_m3b5w"/></g>`,
		"fallback": "withicons:file-signature-duo",
	});
}

export default Component;
