import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/y/ynq19259f.css';
import '../../css/d/d4xhs7bby.css';
import '../../css/b/bbzwvw-ud.css';
import '../../css/i/ibqy8xoph.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="ynq19259f"/><path class="d4xhs7bby"/><path class="bbzwvw-ud"/><path class="ibqy8xoph"/></g>`,
		"fallback": "fmicon:menu-settings-broken",
	});
}

export default Component;
