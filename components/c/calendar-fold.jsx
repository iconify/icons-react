import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/i/im5l30bgr.css';
import '../../css/b/bwjjbc3ax.css';
import '../../css/l/lww4gibow.css';
import '../../css/h/hnvsttqvd.css';
import '../../css/b/b91nm2d8q.css';
import '../../css/k/k9ai37b3r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="im5l30bgr wm-shadow"/><path class="bwjjbc3ax"/><path class="lww4gibow"/><path class="hnvsttqvd"/><path class="b91nm2d8q"/><path class="k9ai37b3r"/></g>`,
		"fallback": "withicons-retro:calendar-fold",
	});
}

export default Component;
