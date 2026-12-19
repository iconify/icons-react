import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f__nic5ty.css';
import '../../css/b/b4455mb5o.css';
import '../../css/a/aqm07gbzy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f__nic5ty"/><path class="b4455mb5o"/><path class="aqm07gbzy"/><path class="f__nic5ty"/></g>`,
		"fallback": "fmicon:add-broken",
	});
}

export default Component;
