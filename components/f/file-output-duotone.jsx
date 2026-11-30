import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tfh8xbbbv.css';
import '../../css/k/ko5m8cp9r.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/l/lfbi3hbvk.css';
import '../../css/i/i8h83hbqq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="tfh8xbbbv"/><path class="ko5m8cp9r"/><path class="boz1ay-3b"/><path class="lfbi3hbvk"/><path class="i8h83hbqq"/></g>`,
		"fallback": "kineticons:file-output-duotone",
	});
}

export default Component;
