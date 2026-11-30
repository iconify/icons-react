import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/d3me29bxr.css';
import '../../css/x/xqth5wbsk.css';
import '../../css/h/h773y4bze.css';
import '../../css/z/ztdmc2b-m.css';
import '../../css/z/zpv3q1bbh.css';
import '../../css/d/dlmn5hb_m.css';
import '../../css/d/d1l9zybnu.css';
import '../../css/l/lymn1951z.css';
import '../../css/s/s7bcm8ban.css';
import '../../css/k/kpqx3kqbl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="d3me29bxr"/><path class="xqth5wbsk"/><path class="h773y4bze"/><path class="ztdmc2b-m"/><path class="zpv3q1bbh"/><path class="dlmn5hb_m"/><path class="d1l9zybnu"/><path class="lymn1951z"/><path class="s7bcm8ban"/><path class="kpqx3kqbl"/></g>`,
		"fallback": "kineticons:ligature-duotone",
	});
}

export default Component;
