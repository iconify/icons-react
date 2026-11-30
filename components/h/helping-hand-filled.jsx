import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/j/jg8sybrjx.css';
import '../../css/e/eofw1bchg.css';
import '../../css/w/w-6uynbsl.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGOxvS1bce" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jg8sybrjx"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="eofw1bchg"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="w-6uynbsl"/></g></mask><rect mask="url(#SVGOxvS1bce)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:helping-hand-filled",
	});
}

export default Component;
