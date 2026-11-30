import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/j/juf4x5l-c.css';
import '../../css/o/om9q-0iid.css';
import '../../css/q/qg30-0bpg.css';
import '../../css/t/tk3r1ikjd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="juf4x5l-c"/><path class="om9q-0iid"/><path class="qg30-0bpg"/><path class="tk3r1ikjd"/></g>`,
		"fallback": "kineticons:scooter-duotone",
	});
}

export default Component;
