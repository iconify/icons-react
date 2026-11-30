import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/i/i9s27_lzd.css';
import '../../css/r/rc_gcpb5h.css';
import '../../css/l/ltq63cc2j.css';
import '../../css/n/nf4disq_m.css';
import '../../css/m/msx-1ab4z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGtUzoIdQt" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="i9s27_lzd"/></mask><g mask="url(#SVGtUzoIdQt)"><path class="rc_gcpb5h"/></g><path class="ltq63cc2j"/><path class="nf4disq_m"/><path class="msx-1ab4z"/></g>`,
		"fallback": "kineticons:cloud-moon-rain-filled",
	});
}

export default Component;
