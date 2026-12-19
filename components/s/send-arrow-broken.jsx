import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/n/ng008uc-h.css';
import '../../css/i/i4em3z_0z.css';
import '../../css/w/wszf1wbsf.css';
import '../../css/i/imfoshban.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="ng008uc-h"/><path class="i4em3z_0z"/><path class="wszf1wbsf"/><path class="imfoshban"/></g>`,
		"fallback": "fmicon:send-arrow-broken",
	});
}

export default Component;
