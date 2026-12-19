import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/ktvh_3iqv.css';
import '../../css/m/m5ltzwp1j.css';
import '../../css/y/yog1aeq-u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ktvh_3iqv"/><path class="m5ltzwp1j"/><path class="yog1aeq-u"/></g>`,
		"fallback": "fmicon:crown-2-twotone",
	});
}

export default Component;
