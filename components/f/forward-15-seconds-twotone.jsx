import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cfakk6bci.css';
import '../../css/c/c3lenpbvx.css';
import '../../css/e/e8xq3fwvy.css';
import '../../css/s/sm1rdbb1m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cfakk6bci"/><path class="c3lenpbvx"/><path class="e8xq3fwvy"/><path class="sm1rdbb1m"/></g>`,
		"fallback": "fmicon:forward-15-seconds-twotone",
	});
}

export default Component;
