import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gy85065lx.css';
import '../../css/u/u7sjykb1e.css';
import '../../css/o/onyqr8g1f.css';
import '../../css/k/k5kyrdbtr.css';
import '../../css/c/cwy94jbcj.css';
import '../../css/b/bf6as03li.css';
import '../../css/u/ukeltl27a.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gy85065lx"/><path class="u7sjykb1e"/><path class="onyqr8g1f"/><path class="k5kyrdbtr"/><path class="cwy94jbcj"/><path class="bf6as03li"/><path class="ukeltl27a"/>`,
		"fallback": "flag:sk-1x1",
	});
}

export default Component;
