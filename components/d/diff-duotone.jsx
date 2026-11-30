import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/p8je66b4a.css';
import '../../css/o/oua9_kf2f.css';
import '../../css/t/tc5jo_b9u.css';
import '../../css/v/vc1mckb3d.css';
import '../../css/h/h2omtfdxo.css';
import '../../css/q/qik8460ao.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="p8je66b4a"/><path class="oua9_kf2f"/><path class="tc5jo_b9u"/><path class="vc1mckb3d"/><path class="h2omtfdxo"/><path class="qik8460ao"/></g>`,
		"fallback": "kineticons:diff-duotone",
	});
}

export default Component;
