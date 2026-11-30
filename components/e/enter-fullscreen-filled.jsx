import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/v/vkg6wz7io.css';
import '../../css/j/jy50pbp7z.css';
import '../../css/g/gkax-vi4z.css';
import '../../css/v/vbd-33-vf.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGfmRAXceJ" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="vkg6wz7io"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jy50pbp7z"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="gkax-vi4z"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="vbd-33-vf"/></g></mask><rect mask="url(#SVGfmRAXceJ)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:enter-fullscreen-filled",
	});
}

export default Component;
