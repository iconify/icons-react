import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/g/guu0ykbun.css';
import '../../css/k/k_hjqybhr.css';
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
		"content": `<g class="dt0cm9dhy"><mask id="SVGgTzMgb9z" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="guu0ykbun"/><path class="k_hjqybhr"/></mask><g mask="url(#SVGgTzMgb9z)"><path class="lnyikbc8p"/><path class="yngb8nd5z"/><path class="e_p-jesxv"/></g><path class="cfdkj1bhe"/></g>`,
		"fallback": "kineticons:archive-x-filled",
	});
}

export default Component;
