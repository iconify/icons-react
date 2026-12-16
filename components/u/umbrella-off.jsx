import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/b/b72zdvbei.css';
import '../../css/a/ahl9_gy4g.css';
import '../../css/o/o0ycoh53b.css';
import '../../css/o/o_0kqbcmy.css';
import '../../css/v/vvx5zcbvx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="b72zdvbei wm-shadow"/><path class="ahl9_gy4g wm-shadow"/><path class="o0ycoh53b"/><path class="o_0kqbcmy"/><path class="vvx5zcbvx wm-s"/></g>`,
		"fallback": "withicons-brutal:umbrella-off",
	});
}

export default Component;
