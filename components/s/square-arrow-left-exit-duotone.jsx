import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/so7639bqv.css';
import '../../css/p/p6u14u35m.css';
import '../../css/f/fsr2z7bpd.css';
import '../../css/r/rgspmqbbc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="so7639bqv"/><path class="p6u14u35m"/><path class="fsr2z7bpd"/><path class="rgspmqbbc"/></g>`,
		"fallback": "kineticons:square-arrow-left-exit-duotone",
	});
}

export default Component;
