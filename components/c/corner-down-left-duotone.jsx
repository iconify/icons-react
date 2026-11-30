import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zcgxi4j1g.css';
import '../../css/m/m2ztktlmf.css';
import '../../css/v/vd60ycbwv.css';
import '../../css/z/z8hv67bxd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="zcgxi4j1g"/><path class="m2ztktlmf"/><path class="vd60ycbwv"/><path class="z8hv67bxd"/></g>`,
		"fallback": "kineticons:corner-down-left-duotone",
	});
}

export default Component;
