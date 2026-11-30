import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cl39vxbpz.css';
import '../../css/q/qswgoe75v.css';
import '../../css/a/a6qpeflvy.css';
import '../../css/n/n4cavdrlx.css';
import '../../css/s/s5cfbccbg.css';
import '../../css/m/mmdc0tboe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="cl39vxbpz"/><path class="qswgoe75v"/><path class="a6qpeflvy"/><path class="n4cavdrlx"/><path class="s5cfbccbg"/><path class="mmdc0tboe"/></g>`,
		"fallback": "kineticons:package-check-duotone",
	});
}

export default Component;
