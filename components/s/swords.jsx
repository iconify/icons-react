import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/t/t1l54vtmu.css';
import '../../css/e/er41xubsz.css';
import '../../css/s/stndlcwnu.css';
import '../../css/t/t_ui_qbjl.css';
import '../../css/m/m1wyev29g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="t1l54vtmu"/><path class="er41xubsz wm-shine"/><path class="stndlcwnu wm-k"/><path class="t_ui_qbjl wm-a"/><path class="m1wyev29g wm-deco"/></g>`,
		"fallback": "withicons-kawaii:swords",
	});
}

export default Component;
