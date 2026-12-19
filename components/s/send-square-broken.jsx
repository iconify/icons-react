import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uwx98z57t.css';
import '../../css/n/nr18sjb3e.css';
import '../../css/y/y0v4bnboz.css';
import '../../css/p/pjw5klbkg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uwx98z57t"/><path class="nr18sjb3e"/><path class="y0v4bnboz"/><path class="pjw5klbkg"/></g>`,
		"fallback": "fmicon:send-square-broken",
	});
}

export default Component;
