import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/e/e13ew-wjr.css';
import '../../css/u/u36qq0sqt.css';
import '../../css/y/y97ehbc-a.css';
import '../../css/o/o2bthy80l.css';
import '../../css/x/xvuuhzbxb.css';
import '../../css/r/rn0fw93fk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="e13ew-wjr wm-shadow"/><path class="u36qq0sqt"/><path class="y97ehbc-a"/><path class="o2bthy80l"/><path class="xvuuhzbxb"/><path class="rn0fw93fk"/></g>`,
		"fallback": "withicons-retro:snake",
	});
}

export default Component;
