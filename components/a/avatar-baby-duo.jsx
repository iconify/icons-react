import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/csi4nrboc.css';
import '../../css/v/vkyxmwb8v.css';
import '../../css/y/y1pvkflae.css';
import '../../css/r/r9t9bxb_l.css';
import '../../css/g/g5g9ul5nz.css';
import '../../css/k/ku_ubxvvj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><circle class="csi4nrboc"/><path class="vkyxmwb8v wm-a"/><path class="wm-a y1pvkflae"/><circle class="r9t9bxb_l"/><path class="g5g9ul5nz"/><path class="ku_ubxvvj wm-a"/></g>`,
		"fallback": "withicons:avatar-baby-duo",
	});
}

export default Component;
