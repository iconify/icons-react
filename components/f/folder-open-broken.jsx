import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/c/cjncd_bhd.css';
import '../../css/e/ejoht9bri.css';
import '../../css/k/ko4xwi4sr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="cjncd_bhd"/><path class="ejoht9bri"/><path class="ko4xwi4sr"/></g>`,
		"fallback": "fmicon:folder-open-broken",
	});
}

export default Component;
