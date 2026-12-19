import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i_idf1w9j.css';
import '../../css/f/fg5weab1u.css';
import '../../css/v/vsj1x5b_z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i_idf1w9j"/><path class="fg5weab1u"/><path class="vsj1x5b_z"/></g>`,
		"fallback": "fmicon:align-right",
	});
}

export default Component;
