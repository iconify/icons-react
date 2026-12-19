import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/ak04fnb4o.css';
import '../../css/b/bmdzu9bfg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ak04fnb4o"/><path class="bmdzu9bfg"/></g>`,
		"fallback": "fmicon:glass-broken",
	});
}

export default Component;
