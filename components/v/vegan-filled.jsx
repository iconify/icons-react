import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/k/kkmgl3b2d.css';
import '../../css/f/f7299m29s.css';
import '../../css/s/s7z5qybuj.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG1qQ8cGyy" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="kkmgl3b2d"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="f7299m29s"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="s7z5qybuj"/></g></mask><rect mask="url(#SVG1qQ8cGyy)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:vegan-filled",
	});
}

export default Component;
