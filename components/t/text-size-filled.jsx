import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/n/nvv2wtgun.css';
import '../../css/w/w5f90sxup.css';
import '../../css/j/j1a2c8bwj.css';
import '../../css/d/dhjxaem7f.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGUQPHnbbN" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="nvv2wtgun"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="w5f90sxup"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="j1a2c8bwj"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="dhjxaem7f"/></g></mask><rect mask="url(#SVGUQPHnbbN)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:text-size-filled",
	});
}

export default Component;
