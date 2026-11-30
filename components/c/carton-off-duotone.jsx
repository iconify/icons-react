import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/ug6l5hbun.css';
import '../../css/h/hh41wpkut.css';
import '../../css/y/ye6eiimje.css';
import '../../css/v/vw6dadc1g.css';
import '../../css/y/yx6y1epmi.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/y/yhm5wbswe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ug6l5hbun"/><path class="hh41wpkut"/><path class="ye6eiimje"/><path class="vw6dadc1g"/><path class="yx6y1epmi"/><path class="sxs-rfblv"/><path class="yhm5wbswe"/></g>`,
		"fallback": "kineticons:carton-off-duotone",
	});
}

export default Component;
