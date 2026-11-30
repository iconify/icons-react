import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/f/fjs9-4b-e.css';
import '../../css/s/sdwhwsn6i.css';
import '../../css/v/vvoa_actd.css';
import '../../css/o/ok9ioqb8x.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGOKpvUm0u" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="fjs9-4b-e"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="sdwhwsn6i"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="vvoa_actd"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ok9ioqb8x"/></g></mask><rect mask="url(#SVGOKpvUm0u)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:swap-filled",
	});
}

export default Component;
