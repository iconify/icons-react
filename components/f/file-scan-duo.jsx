import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/h4uevr50u.css';
import '../../css/h/h5gq_ebyl.css';
import '../../css/l/l9lv5_bcf.css';
import '../../css/f/fuqg5jnxz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="h4uevr50u wm-a"/><path class="h5gq_ebyl wm-a"/><path class="l9lv5_bcf"/><path class="fuqg5jnxz wm-a"/></g>`,
		"fallback": "withicons:file-scan-duo",
	});
}

export default Component;
