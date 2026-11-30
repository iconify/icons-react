import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fhhot_bbq.css';
import '../../css/l/lo4ocebfl.css';
import '../../css/u/u66t0dnuu.css';
import '../../css/k/ke2es4e8t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="fhhot_bbq"/><path class="lo4ocebfl"/><path class="u66t0dnuu"/><path class="ke2es4e8t"/></g>`,
		"fallback": "kineticons:hammer-duotone",
	});
}

export default Component;
