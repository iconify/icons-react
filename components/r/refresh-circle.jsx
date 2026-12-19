import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/l/ln1sp2btn.css';
import '../../css/b/bcgk-l-8j.css';
import '../../css/e/ezb70ab4l.css';
import '../../css/v/vpxhene9g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ey-iqibqg"/><path class="ln1sp2btn"/><path class="bcgk-l-8j"/><path class="ezb70ab4l"/><path class="vpxhene9g"/></g>`,
		"fallback": "fmicon:refresh-circle",
	});
}

export default Component;
