import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b-2g2_bvn.css';
import '../../css/q/qel-iponp.css';
import '../../css/f/fb9ce3zxw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b-2g2_bvn"/><path class="qel-iponp"/><path class="fb9ce3zxw"/></g>`,
		"fallback": "fmicon:favorite-chart-twotone",
	});
}

export default Component;
