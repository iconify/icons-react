import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/crzhtvb1d.css';
import '../../css/r/rdouhmdln.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="crzhtvb1d"/><path class="rdouhmdln"/></g>`,
		"fallback": "fmicon:glass-twotone",
	});
}

export default Component;
