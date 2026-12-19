import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/w/wc8iz7bmy.css';
import '../../css/m/m-djy03pf.css';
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
		"content": `<g class="j7fmnlb4r"><path class="wc8iz7bmy"/><path class="m-djy03pf"/><path class="d1-63ob8i"/><path class="l2qpixbiq"/></g>`,
		"fallback": "fmicon:clipboard-text-twotone",
	});
}

export default Component;
