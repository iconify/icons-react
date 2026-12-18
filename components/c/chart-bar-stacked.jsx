import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gp_8x1bzb.css';
import '../../css/l/laifmypui.css';
import '../../css/h/h-c2kyb3w.css';
import '../../css/m/m8h0ulxpl.css';
import '../../css/n/nyh-ht3dk.css';
import '../../css/r/r5hifabpe.css';
import '../../css/g/ggkkd5b4i.css';
import '../../css/x/xo2t0-a6w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="gp_8x1bzb"><path class="laifmypui"/><path class="h-c2kyb3w"/><path class="m8h0ulxpl"/><path class="nyh-ht3dk"/><path class="r5hifabpe"/><path class="ggkkd5b4i"/><path class="xo2t0-a6w"/></g>`,
		"fallback": "kubai-line:chart-bar-stacked",
	});
}

export default Component;
