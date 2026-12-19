import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/i3qigib_v.css';
import '../../css/h/hcaklbc0l.css';
import '../../css/m/mtsoh4b_i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="i3qigib_v"/><path class="hcaklbc0l"/><path class="mtsoh4b_i"/></g>`,
		"fallback": "fmicon:sidebar-bottom-outline",
	});
}

export default Component;
