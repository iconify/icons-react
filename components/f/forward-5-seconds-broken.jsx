import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e8xq3fwvy.css';
import '../../css/r/rniu5db_n.css';
import '../../css/r/r6qolx97c.css';
import '../../css/i/il0z-40xd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="e8xq3fwvy"/><path class="rniu5db_n"/><path class="r6qolx97c"/><path class="il0z-40xd"/></g>`,
		"fallback": "fmicon:forward-5-seconds-broken",
	});
}

export default Component;
