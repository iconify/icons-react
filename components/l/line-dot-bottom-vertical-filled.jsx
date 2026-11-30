import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/c/c9d511bhy.css';
import '../../css/f/fc5dx3bod.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGCqAH9dot" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="c9d511bhy"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="fc5dx3bod"/></g></mask><rect mask="url(#SVGCqAH9dot)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:line-dot-bottom-vertical-filled",
	});
}

export default Component;
