import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/a/ah2g7tbvz.css';
import '../../css/a/at-dth8cz.css';
import '../../css/e/eeazckbdg.css';
import '../../css/p/pslrqyb1m.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="ah2g7tbvz"/><path class="at-dth8cz"/><path class="eeazckbdg"/><path class="pslrqyb1m"/><path class="ey-iqibqg"/></g>`,
		"fallback": "fmicon:repeat-circle",
	});
}

export default Component;
