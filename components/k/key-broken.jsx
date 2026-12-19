import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qg8kjydln.css';
import '../../css/u/uye8u7vum.css';
import '../../css/b/bcs3a2bhu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qg8kjydln"/><path class="uye8u7vum"/><path class="bcs3a2bhu"/></g>`,
		"fallback": "fmicon:key-broken",
	});
}

export default Component;
