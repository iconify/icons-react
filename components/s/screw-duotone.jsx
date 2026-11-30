import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/m/m-b_c9blf.css';
import '../../css/o/ohjvw6bdq.css';
import '../../css/r/r3ftx3brc.css';
import '../../css/u/um3wbxkhb.css';
import '../../css/u/uhxmdz5yj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="m-b_c9blf"/><path class="ohjvw6bdq"/><path class="r3ftx3brc"/><path class="um3wbxkhb"/><path class="uhxmdz5yj"/></g>`,
		"fallback": "kineticons:screw-duotone",
	});
}

export default Component;
