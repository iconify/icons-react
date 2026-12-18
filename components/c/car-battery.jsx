import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/zbnjy6bui.css';
import '../../css/d/da2p21r4q.css';
import '../../css/i/i3_mgbcia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="zbnjy6bui"/><path class="da2p21r4q"/><path class="i3_mgbcia"/></g>`,
		"fallback": "kubai-line:car-battery",
	});
}

export default Component;
