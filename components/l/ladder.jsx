import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vos71kh1h.css';
import '../../css/c/cyawgdbfv.css';
import '../../css/u/u7-m5lv8x.css';
import '../../css/g/gn_v41bky.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="vos71kh1h"/><path class="cyawgdbfv"/><path class="u7-m5lv8x"/><path class="gn_v41bky"/></g>`,
		"fallback": "kubai-duotone:ladder",
	});
}

export default Component;
