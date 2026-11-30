import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/ech5dxbwj.css';
import '../../css/k/k5wwfjjgy.css';
import '../../css/x/xhoh5ub6f.css';
import '../../css/g/gqmxlpbiu.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/f/f960nwbew.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ech5dxbwj"/><path class="k5wwfjjgy"/><path class="xhoh5ub6f"/><path class="gqmxlpbiu"/><path class="sxs-rfblv"/><path class="f960nwbew"/></g>`,
		"fallback": "kineticons:umbrella-off-duotone",
	});
}

export default Component;
