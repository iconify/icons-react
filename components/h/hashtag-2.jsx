import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hzgev99gu.css';
import '../../css/r/r5nusrbzj.css';
import '../../css/u/um6ohcotb.css';
import '../../css/u/u-gdg1bde.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hzgev99gu"/><path class="r5nusrbzj"/><path class="um6ohcotb"/><path class="u-gdg1bde"/></g>`,
		"fallback": "biskit:hashtag-2",
	});
}

export default Component;
