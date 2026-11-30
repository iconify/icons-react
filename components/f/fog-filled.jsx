import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bcq2mt3-h.css';
import '../../css/a/a523h9bda.css';
import '../../css/s/sx73qmyuv.css';
import '../../css/k/ksfo9yk6c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="bcq2mt3-h"/><path class="a523h9bda"/><path class="sx73qmyuv"/><path class="ksfo9yk6c"/></g>`,
		"fallback": "kineticons:fog-filled",
	});
}

export default Component;
