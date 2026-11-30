import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/f-c1j0pgo.css';
import '../../css/i/i_noixbhb.css';
import '../../css/u/ugt99iu2v.css';
import '../../css/v/v6c2qmy-t.css';
import '../../css/i/ibtwyhpfq.css';
import '../../css/o/ou7yjlb1b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="f-c1j0pgo"/><path class="i_noixbhb"/><path class="ugt99iu2v"/><path class="v6c2qmy-t"/><path class="ibtwyhpfq"/><path class="f-c1j0pgo"/><path class="ou7yjlb1b"/></g>`,
		"fallback": "kineticons:pencil-ruler-duotone",
	});
}

export default Component;
