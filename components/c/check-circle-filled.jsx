import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/x/x46m0kbca.css';
import '../../css/b/blkfxhmbp.css';
import '../../css/o/o_13kdmbd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGJJ8Pvilk" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="x46m0kbca"/></mask><g mask="url(#SVGJJ8Pvilk)"><path class="blkfxhmbp"/><path class="o_13kdmbd"/></g></g>`,
		"fallback": "kineticons:check-circle-filled",
	});
}

export default Component;
