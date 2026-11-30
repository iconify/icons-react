import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/w/w1nuh5ztq.css';
import '../../css/t/txyh1tbqn.css';
import '../../css/v/vi6j7qbxe.css';
import '../../css/z/z0ng_kbsa.css';
import '../../css/g/gf9pi7bzp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG3NBoGcqz" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="w1nuh5ztq"/><path class="txyh1tbqn"/></mask><g mask="url(#SVG3NBoGcqz)"><path class="vi6j7qbxe"/><path class="z0ng_kbsa"/></g><path class="gf9pi7bzp"/></g>`,
		"fallback": "kineticons:broom-filled",
	});
}

export default Component;
