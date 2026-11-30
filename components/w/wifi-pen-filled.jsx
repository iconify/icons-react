import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/u/uey5mlo9x.css';
import '../../css/y/yu1df4bku.css';
import '../../css/s/skvpddbve.css';
import '../../css/o/o3l-rc6aw.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG4g0kDddA" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="uey5mlo9x"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="yu1df4bku"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="skvpddbve"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="o3l-rc6aw"/></g></mask><rect mask="url(#SVG4g0kDddA)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:wifi-pen-filled",
	});
}

export default Component;
