import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c_2cr6bbe.css';
import '../../css/m/mmi20qblv.css';
import '../../css/o/oli8glbxe.css';
import '../../css/z/zpzcqdqhp.css';
import '../../css/h/h0olanbwb.css';
import '../../css/v/vy2fgy-hu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="c_2cr6bbe"/><path class="mmi20qblv"/><path class="oli8glbxe"/><path class="zpzcqdqhp"/><path class="h0olanbwb"/><path class="vy2fgy-hu"/></g>`,
		"fallback": "kineticons:share-duotone",
	});
}

export default Component;
