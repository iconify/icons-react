import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tze-y1zbo.css';
import '../../css/r/r8gxl2e2z.css';
import '../../css/f/f7srs8bvs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="tze-y1zbo"/><path class="r8gxl2e2z"/><path class="f7srs8bvs"/><path class="tze-y1zbo"/><path class="r8gxl2e2z"/></g>`,
		"fallback": "kineticons:sailboat-duotone",
	});
}

export default Component;
