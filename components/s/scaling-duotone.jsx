import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lb_mvbbvr.css';
import '../../css/p/pgrmf7kuf.css';
import '../../css/a/ajk4xybwq.css';
import '../../css/b/btolhcbkj.css';
import '../../css/z/zp7ipk37z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="lb_mvbbvr"/><path class="pgrmf7kuf"/><path class="ajk4xybwq"/><path class="btolhcbkj"/><path class="zp7ipk37z"/></g>`,
		"fallback": "kineticons:scaling-duotone",
	});
}

export default Component;
