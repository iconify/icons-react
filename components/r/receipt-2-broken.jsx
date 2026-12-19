import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b_5c6tkbx.css';
import '../../css/e/e-je8qbmd.css';
import '../../css/e/e7u148bcx.css';
import '../../css/d/dj64xac9x.css';
import '../../css/o/omhkghwpi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b_5c6tkbx"/><path class="e-je8qbmd"/><path class="e7u148bcx"/><path class="dj64xac9x"/><path class="omhkghwpi"/></g>`,
		"fallback": "fmicon:receipt-2-broken",
	});
}

export default Component;
