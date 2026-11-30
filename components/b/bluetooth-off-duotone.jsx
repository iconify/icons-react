import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/ckqsdbbvs.css';
import '../../css/s/s8-s61bjk.css';
import '../../css/c/cjgg13h7w.css';
import '../../css/j/jypeqbb0n.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/w/wq22e__sj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ckqsdbbvs"/><path class="s8-s61bjk"/><path class="cjgg13h7w"/><path class="jypeqbb0n"/><path class="sxs-rfblv"/><path class="wq22e__sj"/></g>`,
		"fallback": "kineticons:bluetooth-off-duotone",
	});
}

export default Component;
