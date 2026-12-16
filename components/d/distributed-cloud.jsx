import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mjhx_yb_c.css';
import '../../css/p/pbudkqucx.css';
import '../../css/f/f2h9lqb3q.css';
import '../../css/w/wxzxeiaae.css';
import '../../css/l/lolqdzbmg.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mjhx_yb_c"/><path class="pbudkqucx"/><path class="f2h9lqb3q"/><path class="wxzxeiaae"/><path class="lolqdzbmg"/>`,
		"fallback": "gcp:distributed-cloud",
	});
}

export default Component;
