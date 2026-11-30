import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/c/cgon3r0xg.css';
import '../../css/y/yu5bbv23y.css';
import '../../css/a/aj4gd9b1e.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGD03Bgbng" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="cgon3r0xg"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="yu5bbv23y"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="aj4gd9b1e"/></g></mask><rect mask="url(#SVGD03Bgbng)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:shovel-filled",
	});
}

export default Component;
