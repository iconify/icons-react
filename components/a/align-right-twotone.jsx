import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lh19cvboo.css';
import '../../css/k/k42tiupnv.css';
import '../../css/v/vsj1x5b_z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lh19cvboo"/><path class="k42tiupnv"/><path class="vsj1x5b_z"/></g>`,
		"fallback": "fmicon:align-right-twotone",
	});
}

export default Component;
