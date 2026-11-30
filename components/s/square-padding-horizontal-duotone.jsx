import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/r/r2io3rb_t.css';
import '../../css/n/n40-rtb4q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="irrffbcbq"/><path class="r2io3rb_t"/><path class="n40-rtb4q"/></g>`,
		"fallback": "kineticons:square-padding-horizontal-duotone",
	});
}

export default Component;
