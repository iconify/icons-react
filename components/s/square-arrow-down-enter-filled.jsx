import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/o/o7cruv9oi.css';
import '../../css/r/r4dvnjb2s.css';
import '../../css/s/s55olbcqz.css';
import '../../css/u/uu4q41bkv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGg6sdgbOX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="o7cruv9oi"/><path class="r4dvnjb2s"/></mask><g mask="url(#SVGg6sdgbOX)"><path class="s55olbcqz"/></g><path class="uu4q41bkv"/></g>`,
		"fallback": "kineticons:square-arrow-down-enter-filled",
	});
}

export default Component;
