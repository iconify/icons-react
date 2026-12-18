import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/e6-kgvb9i.css';
import '../../css/o/o0bg8ybqv.css';
import '../../css/i/ilkoscc2g.css';
import '../../css/r/rwj6vkb1d.css';
import '../../css/t/t7w6-wo0r.css';
import '../../css/c/ctmybxzkh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="e6-kgvb9i"/><path class="o0bg8ybqv"/><path class="ilkoscc2g"/><path class="rwj6vkb1d"/><path class="t7w6-wo0r"/><path class="ctmybxzkh"/></g>`,
		"fallback": "kubai-line:tram",
	});
}

export default Component;
