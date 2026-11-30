import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/d/dfe-ccbyv.css';
import '../../css/v/v4-f9eblx.css';
import '../../css/k/k-944gbwm.css';
import '../../css/i/igry1hp8g.css';
import '../../css/t/tb1zwba-n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGMf4J7bOR" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="dfe-ccbyv"/><path class="v4-f9eblx"/></mask><g mask="url(#SVGMf4J7bOR)"><path class="k-944gbwm"/><path class="igry1hp8g"/></g><path class="tb1zwba-n"/></g>`,
		"fallback": "kineticons:brush-cleaning-filled",
	});
}

export default Component;
