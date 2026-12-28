import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/q/qwcv7by-p.css';
import '../../css/y/ybfkpfoal.css';
import '../../css/z/zequ1ybzk.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="qwcv7by-p"/><path class="ybfkpfoal"/><path class="zequ1ybzk"/></g>`,
		"fallback": "flag:td-1x1",
	});
}

export default Component;
