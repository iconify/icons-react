import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xu9qj4bou.css';
import '../../css/r/r3yoa-hmz.css';
import '../../css/q/qwkclh0cf.css';
import '../../css/s/sxlwlmkmh.css';
import '../../css/m/m1mjigbsi.css';
import '../../css/n/nn06awcbb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="xu9qj4bou"/><path class="r3yoa-hmz"/><path class="qwkclh0cf"/><path class="sxlwlmkmh"/><path class="m1mjigbsi"/><path class="nn06awcbb"/></g>`,
		"fallback": "kineticons:philippine-peso-duotone",
	});
}

export default Component;
