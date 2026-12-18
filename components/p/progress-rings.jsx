import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bhh_m-bkm.css';
import '../../css/i/ix4_2j0xj.css';
import '../../css/y/yenjpdbhl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bhh_m-bkm"/><path class="ix4_2j0xj"/><path class="yenjpdbhl"/></g>`,
		"fallback": "biskit:progress-rings",
	});
}

export default Component;
