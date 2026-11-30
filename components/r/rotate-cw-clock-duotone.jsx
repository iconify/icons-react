import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jfsq2-bim.css';
import '../../css/w/wrqeu-0io.css';
import '../../css/i/i690fccfq.css';
import '../../css/b/b_dv65b8k.css';
import '../../css/i/iqm4fdcqx.css';
import '../../css/h/hc4l-jbdt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="jfsq2-bim"/><path class="wrqeu-0io"/><path class="i690fccfq"/><path class="b_dv65b8k"/><path class="iqm4fdcqx"/><path class="hc4l-jbdt"/></g>`,
		"fallback": "kineticons:rotate-cw-clock-duotone",
	});
}

export default Component;
