import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rq_v0zqpj.css';
import '../../css/l/lazwij3sq.css';
import '../../css/w/wlxxx-bfa.css';
import '../../css/z/zq1taq9ds.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="rq_v0zqpj"/><path class="lazwij3sq"/><path class="wlxxx-bfa"/><path class="zq1taq9ds"/></g>`,
		"fallback": "kineticons:chevrons-down-duotone",
	});
}

export default Component;
