import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/x/xz3hocb3v.css';
import '../../css/z/z9-hy8mfv.css';
import '../../css/e/epu9o7b7j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGJJ5YXd6B" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="xz3hocb3v"/></mask><g mask="url(#SVGJJ5YXd6B)"><path class="z9-hy8mfv"/><path class="epu9o7b7j"/></g></g>`,
		"fallback": "kineticons:mouth-filled",
	});
}

export default Component;
