import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/w/woxzi003r.css';
import '../../css/a/anz0zgr1w.css';
import '../../css/d/d1-63ob8i.css';
import '../../css/l/l2qpixbiq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="woxzi003r"/><path class="anz0zgr1w"/><path class="d1-63ob8i"/><path class="l2qpixbiq"/></g>`,
		"fallback": "fmicon:clipboard-close",
	});
}

export default Component;
