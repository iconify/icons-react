import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/eylbr3_9t.css';
import '../../css/t/tldtqlb3m.css';
import '../../css/b/b41jutbsi.css';
import '../../css/k/k4j9-ccbl.css';
import '../../css/z/zugrvnb7t.css';
import '../../css/n/n5-apabry.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="eylbr3_9t"/><path class="tldtqlb3m"/><path class="b41jutbsi"/><path class="k4j9-ccbl"/><path class="zugrvnb7t"/><path class="eylbr3_9t"/><path class="n5-apabry"/></g>`,
		"fallback": "kineticons:piano-duotone",
	});
}

export default Component;
