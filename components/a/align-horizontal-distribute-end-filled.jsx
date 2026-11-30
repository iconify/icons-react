import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/izpfmh1uv.css';
import '../../css/r/r5xshmk3d.css';
import '../../css/w/w79q6q1tl.css';
import '../../css/b/baji9pdkw.css';
import '../../css/i/iegcnjb3p.css';
import '../../css/p/pk1ekjvnl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="izpfmh1uv"/><path class="r5xshmk3d"/><path class="w79q6q1tl"/><path class="baji9pdkw"/><path class="iegcnjb3p"/><path class="pk1ekjvnl"/></g>`,
		"fallback": "kineticons:align-horizontal-distribute-end-filled",
	});
}

export default Component;
