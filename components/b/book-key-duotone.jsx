import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mjsvfacvl.css';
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
		"content": `<g class="dt0cm9dhy"><path class="mjsvfacvl"/><path class="jdeon9bvf"/><path class="j63up2pjm"/><path class="gb43o-b8h"/><path class="sqs_qacof"/><path class="yde7g9buw"/><path class="jdeon9bvf"/></g>`,
		"fallback": "kineticons:book-key-duotone",
	});
}

export default Component;
