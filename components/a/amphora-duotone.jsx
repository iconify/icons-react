import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/efv-zsbgs.css';
import '../../css/k/kdu4ius8f.css';
import '../../css/c/ch2_x-efd.css';
import '../../css/m/miesnxb7a.css';
import '../../css/t/tbb5yobju.css';
import '../../css/n/niumdbq7j.css';
import '../../css/w/wvg4ydbao.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="efv-zsbgs"/><path class="kdu4ius8f"/><path class="ch2_x-efd"/><path class="miesnxb7a"/><path class="tbb5yobju"/><path class="niumdbq7j"/><path class="wvg4ydbao"/></g>`,
		"fallback": "kineticons:amphora-duotone",
	});
}

export default Component;
