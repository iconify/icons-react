import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l3r6dopmt.css';
import '../../css/t/tg6iw_dyv.css';
import '../../css/z/zw0sbsb6s.css';
import '../../css/e/eb99-ubam.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="l3r6dopmt"/><path class="tg6iw_dyv wm-a"/><path class="zw0sbsb6s"/><path class="eb99-ubam wm-a"/></g>`,
		"fallback": "withicons:walkie-talkie-duo",
	});
}

export default Component;
