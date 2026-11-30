import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/q/qo4a4ub3c.css';
import '../../css/c/caqoa8cru.css';
import '../../css/x/xpvg03soj.css';
import '../../css/j/je601vgdl.css';
import '../../css/g/gme1ggm9b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGrhnMeS3O" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="qo4a4ub3c"/></mask><mask id="SVG2jZS6dUQ" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="caqoa8cru"/></mask><g mask="url(#SVGrhnMeS3O)"><path class="xpvg03soj"/><path class="je601vgdl"/></g><g mask="url(#SVG2jZS6dUQ)"><path class="gme1ggm9b"/></g></g>`,
		"fallback": "kineticons:leaf-filled",
	});
}

export default Component;
