import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/h/huchwmb7m.css';
import '../../css/e/emqtzwb0r.css';
import '../../css/h/hrj-_jxvv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="huchwmb7m"/><path class="emqtzwb0r"/><path class="hrj-_jxvv"/></g>`,
		"fallback": "fmicon:edit-2",
	});
}

export default Component;
