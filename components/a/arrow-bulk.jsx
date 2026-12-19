import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/njyw-tb6b.css';
import '../../css/n/nntgypbgv.css';
import '../../css/o/o8z9glbdm.css';
import '../../css/m/mt51nlbjf.css';
import '../../css/u/uli9xz87t.css';
import '../../css/j/jtx3mig2s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="njyw-tb6b"/><path class="nntgypbgv"/><path class="o8z9glbdm"/><path class="mt51nlbjf"/><path class="uli9xz87t"/><path class="jtx3mig2s"/></g>`,
		"fallback": "fmicon:arrow-bulk",
	});
}

export default Component;
