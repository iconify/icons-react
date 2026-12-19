import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/z/zhb0zqwhe.css';
import '../../css/c/c3gk6ob4s.css';
import '../../css/y/yh2qbhc2c.css';
import '../../css/a/aiow4fb5d.css';
import '../../css/i/iik8fd9rs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="zhb0zqwhe"/><path class="c3gk6ob4s"/></g><path class="yh2qbhc2c"/><path class="aiow4fb5d"/><path class="iik8fd9rs"/></g>`,
		"fallback": "fmicon:tag-cross-duotone",
	});
}

export default Component;
