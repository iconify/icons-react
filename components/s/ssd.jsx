import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y3jfpybnn.css';
import '../../css/z/zobtaob_b.css';
import '../../css/a/a6h11icdc.css';
import '../../css/p/pts2-acil.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y3jfpybnn"/><path class="zobtaob_b"/><path class="a6h11icdc"/><path class="pts2-acil"/></g>`,
		"fallback": "biskit:ssd",
	});
}

export default Component;
