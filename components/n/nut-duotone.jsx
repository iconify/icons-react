import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/z_3i-gbzv.css';
import '../../css/t/tgbtofu1g.css';
import '../../css/l/lzyk5cbht.css';
import '../../css/k/kg90764oa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="z_3i-gbzv"/><path class="tgbtofu1g"/><path class="lzyk5cbht"/><path class="tgbtofu1g"/><path class="kg90764oa"/></g>`,
		"fallback": "kineticons:nut-duotone",
	});
}

export default Component;
