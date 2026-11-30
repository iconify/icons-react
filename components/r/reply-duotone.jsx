import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gwrxb03xc.css';
import '../../css/t/trjlk7jcg.css';
import '../../css/r/ropr7qbpb.css';
import '../../css/h/h_hshjbcj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="gwrxb03xc"/><path class="trjlk7jcg"/><path class="ropr7qbpb"/><path class="h_hshjbcj"/></g>`,
		"fallback": "kineticons:reply-duotone",
	});
}

export default Component;
