import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/n/n0c-4pb_d.css';
import '../../css/c/cfbdwcj6g.css';
import '../../css/g/g0o_vr2vx.css';
import '../../css/u/u6r095btk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="n0c-4pb_d"/><path class="cfbdwcj6g"/><path class="g0o_vr2vx"/><path class="u6r095btk"/></g>`,
		"fallback": "matita:folder-git",
	});
}

export default Component;
