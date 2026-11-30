import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/r/r-vyvh-9f.css';
import '../../css/a/ayts4x92j.css';
import '../../css/g/g1ptcdcxe.css';
import '../../css/u/ulcajlw6s.css';
import '../../css/c/cog8ftb_g.css';
import '../../css/l/lr02_ebwb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGpeU9lenF" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="r-vyvh-9f"/><path class="ayts4x92j"/><path class="g1ptcdcxe"/></mask><g mask="url(#SVGpeU9lenF)"><path class="ulcajlw6s"/><path class="cog8ftb_g"/></g><path class="lr02_ebwb"/></g>`,
		"fallback": "kineticons:parking-meter-filled",
	});
}

export default Component;
