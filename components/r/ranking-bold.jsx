import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gv2bidbok.css';
import '../../css/d/d24g9rmtc.css';
import '../../css/g/gowsttcbs.css';
import '../../css/h/hvwztvblc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gv2bidbok"/><path class="d24g9rmtc"/><path class="gowsttcbs"/><path class="hvwztvblc"/></g>`,
		"fallback": "fmicon:ranking-bold",
	});
}

export default Component;
