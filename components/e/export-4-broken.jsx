import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p8ghtfi5f.css';
import '../../css/s/sgly_2jbe.css';
import '../../css/r/r4ad8lbsk.css';
import '../../css/m/mtotobtmq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p8ghtfi5f"/><path class="sgly_2jbe"/><path class="r4ad8lbsk"/><path class="mtotobtmq"/></g>`,
		"fallback": "fmicon:export-4-broken",
	});
}

export default Component;
