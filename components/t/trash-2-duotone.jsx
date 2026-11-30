import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/urdtk_qqh.css';
import '../../css/e/ew8lc9fxa.css';
import '../../css/f/fpad0ccyb.css';
import '../../css/n/ngd8blbkj.css';
import '../../css/x/xgrfb-bqu.css';
import '../../css/p/p7oh19n1k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="urdtk_qqh"/><path class="ew8lc9fxa"/><path class="fpad0ccyb"/><path class="ngd8blbkj"/><path class="xgrfb-bqu"/><path class="p7oh19n1k"/></g>`,
		"fallback": "kineticons:trash-2-duotone",
	});
}

export default Component;
