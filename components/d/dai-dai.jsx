import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/l/lm65-xbfp.css';
import '../../css/g/gs38n2yfn.css';
import '../../css/c/ctw6krbfu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="ey-iqibqg"/><path class="lm65-xbfp"/><path class="gs38n2yfn"/><path class="ctw6krbfu"/></g>`,
		"fallback": "fmicon:dai-dai",
	});
}

export default Component;
