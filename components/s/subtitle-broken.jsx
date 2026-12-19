import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/seg7yc65s.css';
import '../../css/d/d6yi4zb2x.css';
import '../../css/t/tode2l7rg.css';
import '../../css/v/v7b4aacdm.css';
import '../../css/x/x3zsd3eon.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="seg7yc65s"/><path class="d6yi4zb2x"/><path class="tode2l7rg"/><path class="v7b4aacdm"/><path class="x3zsd3eon"/></g>`,
		"fallback": "fmicon:subtitle-broken",
	});
}

export default Component;
