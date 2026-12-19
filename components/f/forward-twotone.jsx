import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x5wl1o3sk.css';
import '../../css/e/ehzx9wa6w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="x5wl1o3sk"/><path class="ehzx9wa6w"/></g>`,
		"fallback": "fmicon:forward-twotone",
	});
}

export default Component;
