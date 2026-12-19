import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uwx98z57t.css';
import '../../css/i/i5v-5xbjr.css';
import '../../css/s/s8-0jobka.css';
import '../../css/v/vrwp6ubgm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uwx98z57t"/><path class="i5v-5xbjr"/><path class="s8-0jobka"/><path class="vrwp6ubgm"/></g>`,
		"fallback": "fmicon:percentage-square-broken",
	});
}

export default Component;
