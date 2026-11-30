import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/r/rcf_ctb9p.css';
import '../../css/l/lnyikbc8p.css';
import '../../css/y/yngb8nd5z.css';
import '../../css/e/e_p-jesxv.css';
import '../../css/c/cfdkj1bhe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG77WA0cUI" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="rcf_ctb9p"/></mask><g mask="url(#SVG77WA0cUI)"><path class="lnyikbc8p"/><path class="yngb8nd5z"/><path class="e_p-jesxv"/></g><path class="cfdkj1bhe"/></g>`,
		"fallback": "kineticons:archive-filled",
	});
}

export default Component;
