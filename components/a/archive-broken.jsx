import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/eap51tb-u.css';
import '../../css/y/yitye5bah.css';
import '../../css/q/qwo_2ccds.css';
import '../../css/r/ro9lmibbo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="eap51tb-u"/><path class="yitye5bah"/><path class="qwo_2ccds"/><path class="ro9lmibbo"/></g>`,
		"fallback": "fmicon:archive-broken",
	});
}

export default Component;
