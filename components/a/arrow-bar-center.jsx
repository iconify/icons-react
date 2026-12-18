import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dy0u1soqp.css';
import '../../css/v/v-pu_hbrk.css';
import '../../css/y/y36wwv5tf.css';
import '../../css/u/u-l_cjbsv.css';
import '../../css/d/d79a7rn_w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dy0u1soqp"/><path class="v-pu_hbrk"/><path class="y36wwv5tf"/><path class="u-l_cjbsv"/><path class="d79a7rn_w"/></g>`,
		"fallback": "biskit:arrow-bar-center",
	});
}

export default Component;
