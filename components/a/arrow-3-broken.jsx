import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e5c-2e9jc.css';
import '../../css/z/z1hbvnb8b.css';
import '../../css/f/fz5fptblv.css';
import '../../css/q/q5zgm5bfv.css';
import '../../css/e/ecd3iybay.css';
import '../../css/g/gdf3xhb4p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="e5c-2e9jc"/><path class="z1hbvnb8b"/><path class="fz5fptblv"/><path class="q5zgm5bfv"/><path class="ecd3iybay"/><path class="gdf3xhb4p"/></g>`,
		"fallback": "fmicon:arrow-3-broken",
	});
}

export default Component;
