import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/c/cxjf4bc6z.css';
import '../../css/b/bv5jne_7b.css';
import '../../css/d/d57kqzbic.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGkW3qXduU" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="cxjf4bc6z"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="bv5jne_7b"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="d57kqzbic"/></g></mask><rect mask="url(#SVGkW3qXduU)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:more-vertical-filled",
	});
}

export default Component;
