import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lu_4ptbyr.css';
import '../../css/g/gtey0db_e.css';
import '../../css/q/qswgoe75v.css';
import '../../css/a/ah05ahbrk.css';
import '../../css/a/aqnfntb9p.css';
import '../../css/s/s5cfbccbg.css';
import '../../css/m/mmdc0tboe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="lu_4ptbyr"/><path class="gtey0db_e"/><path class="qswgoe75v"/><path class="ah05ahbrk"/><path class="aqnfntb9p"/><path class="s5cfbccbg"/><path class="mmdc0tboe"/><path class="gtey0db_e"/></g>`,
		"fallback": "kineticons:package-search-duotone",
	});
}

export default Component;
