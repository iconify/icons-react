import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n5_-52bbg.css';
import '../../css/z/z6ujo9bku.css';
import '../../css/j/j81oo0bvs.css';
import '../../css/z/zel-v1vxz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="n5_-52bbg"/><path class="z6ujo9bku"/><path class="j81oo0bvs"/><path class="zel-v1vxz"/></g>`,
		"fallback": "fmicon:call-add-broken",
	});
}

export default Component;
