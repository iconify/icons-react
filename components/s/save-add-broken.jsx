import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a8835xb0o.css';
import '../../css/j/j6mo9kb6d.css';
import '../../css/w/wix--abns.css';
import '../../css/q/qpuvw3cfe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="a8835xb0o"/><path class="j6mo9kb6d"/><path class="wix--abns"/><path class="qpuvw3cfe"/></g>`,
		"fallback": "fmicon:save-add-broken",
	});
}

export default Component;
