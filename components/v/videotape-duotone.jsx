import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qkyfnnbsc.css';
import '../../css/m/mqtixbwqo.css';
import '../../css/e/em9hcab7l.css';
import '../../css/l/l0v-b4kbr.css';
import '../../css/r/r-_aov_4m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qkyfnnbsc"/><path class="qkyfnnbsc"/><path class="mqtixbwqo"/><path class="em9hcab7l"/><path class="l0v-b4kbr"/><path class="r-_aov_4m"/></g>`,
		"fallback": "kineticons:videotape-duotone",
	});
}

export default Component;
