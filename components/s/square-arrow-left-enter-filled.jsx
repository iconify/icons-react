import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/g/ggko4kbin.css';
import '../../css/x/x_1rq4v9a.css';
import '../../css/s/s55olbcqz.css';
import '../../css/u/unbe7cbkw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGMWjV2mbu" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ggko4kbin"/><path class="x_1rq4v9a"/></mask><g mask="url(#SVGMWjV2mbu)"><path class="s55olbcqz"/></g><path class="unbe7cbkw"/></g>`,
		"fallback": "kineticons:square-arrow-left-enter-filled",
	});
}

export default Component;
