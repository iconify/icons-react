import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ec4l1pm7u.css';
import '../../css/x/xbpobiblg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ec4l1pm7u"/><path class="xbpobiblg"/></g>`,
		"fallback": "fmicon:video-octagon-bulk",
	});
}

export default Component;
