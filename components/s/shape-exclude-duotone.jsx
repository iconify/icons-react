import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/ixxu86-be.css';
import '../../css/b/bey2lo5-m.css';
import '../../css/d/ddgksjbyn.css';
import '../../css/r/rt171ku5o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ixxu86-be"/><path class="bey2lo5-m"/><path class="ddgksjbyn"/><path class="rt171ku5o"/></g>`,
		"fallback": "kineticons:shape-exclude-duotone",
	});
}

export default Component;
