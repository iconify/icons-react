import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/oivtx-b9j.css';
import '../../css/k/khrau_bum.css';
import '../../css/b/b9b19ub-t.css';
import '../../css/b/bq5gk6b1h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="oivtx-b9j"/><path class="khrau_bum"/><path class="b9b19ub-t"/><path class="bq5gk6b1h"/></g>`,
		"fallback": "fmicon:ranking-support-like-question-twotone",
	});
}

export default Component;
