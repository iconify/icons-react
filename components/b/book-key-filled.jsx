import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/ul6y6-bee.css';
import '../../css/u/ut5zdm3wk.css';
import '../../css/j/jdeon9bvf.css';
import '../../css/j/j63up2pjm.css';
import '../../css/g/gb43o-b8h.css';
import '../../css/s/sqs_qacof.css';
import '../../css/y/yde7g9buw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ul6y6-bee"/><path class="ut5zdm3wk"/><path class="jdeon9bvf"/><path class="j63up2pjm"/><path class="gb43o-b8h"/><path class="sqs_qacof"/><path class="yde7g9buw"/></g>`,
		"fallback": "kineticons:book-key-filled",
	});
}

export default Component;
