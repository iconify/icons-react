import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/umy8yc4ee.css';
import '../../css/w/w10b0abvg.css';
import '../../css/r/rop00yb1w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="umy8yc4ee"/><path class="w10b0abvg"/><path class="rop00yb1w"/></g>`,
		"fallback": "fmicon:repeate-one",
	});
}

export default Component;
