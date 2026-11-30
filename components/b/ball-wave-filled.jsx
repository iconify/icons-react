import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/i/i0uv_gs3k.css';
import '../../css/x/x9chqz2wy.css';
import '../../css/w/w9hlx7bwi.css';
import '../../css/s/s56ivfbsu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG8UmQ4dut" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="i0uv_gs3k"/></mask><g mask="url(#SVG8UmQ4dut)"><path class="x9chqz2wy"/><path class="w9hlx7bwi"/></g><path class="s56ivfbsu"/></g>`,
		"fallback": "kineticons:ball-wave-filled",
	});
}

export default Component;
