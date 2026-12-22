import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/d/dy-bfeb1w.css';
import '../../css/w/wt6lc7bpx.css';
import '../../css/r/rtlurt06q.css';
import '../../css/r/r33xpnaiq.css';
import '../../css/u/uhkwb0bge.css';
import '../../css/z/zpm8ybcfz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="dy-bfeb1w"/><path class="wt6lc7bpx"/><path class="rtlurt06q"/><path class="r33xpnaiq"/><path class="uhkwb0bge"/><path class="zpm8ybcfz"/></g>`,
		"fallback": "matita:binary",
	});
}

export default Component;
