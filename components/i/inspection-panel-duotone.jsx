import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/q/q3858x_jz.css';
import '../../css/j/jmwp9sq8i.css';
import '../../css/b/bgy40actr.css';
import '../../css/q/qotjdbeyj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="irrffbcbq"/><path class="q3858x_jz"/><path class="jmwp9sq8i"/><path class="bgy40actr"/><path class="qotjdbeyj"/></g>`,
		"fallback": "kineticons:inspection-panel-duotone",
	});
}

export default Component;
