import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tk4h36tad.css';
import '../../css/p/pbttw0y_d.css';
import '../../css/j/jq_nu4tdo.css';
import '../../css/d/dg33mi20g.css';
import '../../css/j/jlvwuwbyu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tk4h36tad"/><path class="pbttw0y_d"/><path class="jq_nu4tdo"/><path class="dg33mi20g"/><path class="jlvwuwbyu"/></g>`,
		"fallback": "fmicon:backward-10-seconds-broken",
	});
}

export default Component;
