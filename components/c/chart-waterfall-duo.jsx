import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pyqqyobiw.css';
import '../../css/s/sukohubkj.css';
import '../../css/d/d9068bb3u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="pyqqyobiw"/><path class="sukohubkj wm-a"/><path class="d9068bb3u"/></g>`,
		"fallback": "withicons:chart-waterfall-duo",
	});
}

export default Component;
