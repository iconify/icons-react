import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qxwcsrifi.css';
import '../../css/r/rexsipb3z.css';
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
		"content": `<g class="hntgybcog"><path class="qxwcsrifi"/><path class="rexsipb3z"/><path class="w10b0abvg"/><path class="rop00yb1w"/></g>`,
		"fallback": "fmicon:repeate-one-broken",
	});
}

export default Component;
