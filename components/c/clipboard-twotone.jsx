import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fo1d_6bwx.css';
import '../../css/q/q0vseibll.css';
import '../../css/l/lxz_hkb2l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fo1d_6bwx"/><path class="q0vseibll"/><path class="lxz_hkb2l"/></g>`,
		"fallback": "fmicon:clipboard-twotone",
	});
}

export default Component;
