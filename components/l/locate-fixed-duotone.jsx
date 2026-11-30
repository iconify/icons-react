import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wuovuxbsi.css';
import '../../css/q/qkwdj_b1h.css';
import '../../css/k/k7ck5w40o.css';
import '../../css/c/c7vvoc43a.css';
import '../../css/b/bmb184bsy.css';
import '../../css/l/l7tz4wtzp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wuovuxbsi"/><path class="qkwdj_b1h"/><path class="k7ck5w40o"/><path class="c7vvoc43a"/><path class="bmb184bsy"/><path class="wuovuxbsi"/><path class="l7tz4wtzp"/></g>`,
		"fallback": "kineticons:locate-fixed-duotone",
	});
}

export default Component;
