import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dektk_bnx.css';
import '../../css/t/tt4m7ub8b.css';
import '../../css/i/ismzgnb2m.css';
import '../../css/a/ae9tfkd-z.css';
import '../../css/u/uhylgybmb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dektk_bnx"/><path class="tt4m7ub8b"/><path class="ismzgnb2m"/><path class="ae9tfkd-z"/><path class="uhylgybmb"/></g>`,
		"fallback": "fmicon:wanchain-wan-broken",
	});
}

export default Component;
