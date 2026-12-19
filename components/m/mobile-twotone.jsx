import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l5iyl4vbg.css';
import '../../css/r/r3bevo57y.css';
import '../../css/z/zxtcxrh8k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l5iyl4vbg"/><path class="r3bevo57y"/><path class="zxtcxrh8k"/></g>`,
		"fallback": "fmicon:mobile-twotone",
	});
}

export default Component;
