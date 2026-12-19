import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yw2wdncae.css';
import '../../css/i/i-r5gil-u.css';
import '../../css/s/sxjfj9pym.css';
import '../../css/y/ytc_zqb4s.css';
import '../../css/e/el9r7obsm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yw2wdncae"/><path class="i-r5gil-u"/><path class="sxjfj9pym"/><path class="ytc_zqb4s"/><path class="el9r7obsm"/></g>`,
		"fallback": "fmicon:alarm-twotone",
	});
}

export default Component;
