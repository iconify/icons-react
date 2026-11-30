import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/r/r3faxubne.css';
import '../../css/t/t87ohzbeq.css';
import '../../css/f/fh8qvubus.css';
import '../../css/t/t3rq50btb.css';
import '../../css/p/phheenb4j.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGLHbsJbSH" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="r3faxubne"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="t87ohzbeq"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="fh8qvubus"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="t3rq50btb"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="phheenb4j"/></g></mask><rect mask="url(#SVGLHbsJbSH)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:tally-filled",
	});
}

export default Component;
