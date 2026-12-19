import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c1_83la3m.css';
import '../../css/z/zel-v1vxz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="c1_83la3m"/><path class="zel-v1vxz"/></g>`,
		"fallback": "fmicon:call-incoming-broken",
	});
}

export default Component;
