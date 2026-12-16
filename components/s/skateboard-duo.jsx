import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gkjv-2brq.css';
import '../../css/n/nh_zwpf9b.css';
import '../../css/i/isytf8tgh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="gkjv-2brq wm-a"/><path class="nh_zwpf9b"/><path class="isytf8tgh wm-a"/></g>`,
		"fallback": "withicons:skateboard-duo",
	});
}

export default Component;
