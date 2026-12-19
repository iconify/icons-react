import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/ghtrr0ben.css';
import '../../css/q/qq_tucyyr.css';
import '../../css/u/u-6l_2b2d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ghtrr0ben"/><path class="qq_tucyyr"/><path class="u-6l_2b2d"/></g>`,
		"fallback": "fmicon:previous-broken",
	});
}

export default Component;
