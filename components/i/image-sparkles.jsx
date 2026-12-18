import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/bkcwrz6lb.css';
import '../../css/j/jvutln98e.css';
import '../../css/t/tgic7sbbo.css';
import '../../css/w/wbg8dy6lk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="bkcwrz6lb"/><path class="jvutln98e"/><path class="tgic7sbbo"/><path class="wbg8dy6lk"/></g>`,
		"fallback": "kubai-line:image-sparkles",
	});
}

export default Component;
