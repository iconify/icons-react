import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vhf3_kexp.css';
import '../../css/y/yd4qsui5t.css';
import '../../css/r/r92ux-bii.css';
import '../../css/o/o-36rtbpi.css';
import '../../css/n/nr_c3bb1l.css';
import '../../css/p/pvig-xbau.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="vhf3_kexp"/><path class="yd4qsui5t"/><path class="r92ux-bii"/><path class="o-36rtbpi"/><path class="nr_c3bb1l"/><path class="pvig-xbau"/></g>`,
		"fallback": "kineticons:chart-no-axes-combined",
	});
}

export default Component;
