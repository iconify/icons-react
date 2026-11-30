import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/m/mj5s13rae.css';
import '../../css/v/vi7bywbwq.css';
import '../../css/t/tnspednvf.css';
import '../../css/e/ex7g_1qkw.css';
import '../../css/c/cxjf4bc6z.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGDgtOzlTJ" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="mj5s13rae"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="vi7bywbwq"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="tnspednvf"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ex7g_1qkw"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="cxjf4bc6z"/></g></mask><rect mask="url(#SVGDgtOzlTJ)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:galaxy-filled",
	});
}

export default Component;
