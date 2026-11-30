import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qqd0umb2r.css';
import '../../css/q/qswgoe75v.css';
import '../../css/a/awanndb9b.css';
import '../../css/s/s1x6cxbhc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qqd0umb2r"/><path class="qqd0umb2r"/><path class="qswgoe75v"/><path class="awanndb9b"/><path class="s1x6cxbhc"/></g>`,
		"fallback": "kineticons:package-duotone",
	});
}

export default Component;
