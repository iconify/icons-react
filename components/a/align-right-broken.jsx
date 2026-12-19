import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i_idf1w9j.css';
import '../../css/e/exxav_b0h.css';
import '../../css/y/ykbflfbip.css';
import '../../css/v/vsj1x5b_z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i_idf1w9j"/><path class="exxav_b0h"/><path class="ykbflfbip"/><path class="vsj1x5b_z"/></g>`,
		"fallback": "fmicon:align-right-broken",
	});
}

export default Component;
