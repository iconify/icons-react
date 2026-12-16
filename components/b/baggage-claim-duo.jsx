import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/an9ymab-x.css';
import '../../css/s/s7p-e_bxv.css';
import '../../css/j/johjhxbpo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="an9ymab-x wm-a"/><path class="s7p-e_bxv wm-a"/><path class="johjhxbpo"/></g>`,
		"fallback": "withicons:baggage-claim-duo",
	});
}

export default Component;
