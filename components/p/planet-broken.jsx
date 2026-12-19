import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rxq50-bsj.css';
import '../../css/x/xy7siiblg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path pathLength="100" class="rxq50-bsj"/><path class="xy7siiblg"/></g>`,
		"fallback": "fmicon:planet-broken",
	});
}

export default Component;
