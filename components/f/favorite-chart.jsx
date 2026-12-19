import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b-2g2_bvn.css';
import '../../css/d/dtkfd1bzi.css';
import '../../css/f/fb9ce3zxw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b-2g2_bvn"/><path class="dtkfd1bzi"/><path class="fb9ce3zxw"/></g>`,
		"fallback": "fmicon:favorite-chart",
	});
}

export default Component;
