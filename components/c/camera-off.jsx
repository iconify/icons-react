import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/momtzlu5j.css';
import '../../css/j/jhwmj9bvh.css';
import '../../css/w/w_x9lfjei.css';
import '../../css/r/r3tzqv7sv.css';
import '../../css/r/rsrhfac5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="momtzlu5j"/><path class="jhwmj9bvh"/><path class="w_x9lfjei"/><path class="r3tzqv7sv"/><path class="rsrhfac5n"/></g>`,
		"fallback": "biskit:camera-off",
	});
}

export default Component;
