import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wychwvbfb.css';
import '../../css/k/k2o_d5bjn.css';
import '../../css/e/edbphdcgm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wychwvbfb"/><path class="k2o_d5bjn"/><path class="edbphdcgm"/></g>`,
		"fallback": "biskit:align-top",
	});
}

export default Component;
