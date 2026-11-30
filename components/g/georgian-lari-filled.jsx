import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/f/fcd7cdbqe.css';
import '../../css/d/du1ca8xbl.css';
import '../../css/l/lio6fyirw.css';
import '../../css/u/ui32hib9b.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGdFmcacAW" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="fcd7cdbqe"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="du1ca8xbl"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="lio6fyirw"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ui32hib9b"/></g></mask><rect mask="url(#SVGdFmcacAW)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:georgian-lari-filled",
	});
}

export default Component;
