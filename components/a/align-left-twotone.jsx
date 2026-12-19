import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/ws0xsxd_z.css';
import '../../css/w/w_8z5o85t.css';
import '../../css/v/vi_w7lm8h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ws0xsxd_z"/><path class="w_8z5o85t"/><path class="vi_w7lm8h"/></g>`,
		"fallback": "fmicon:align-left-twotone",
	});
}

export default Component;
