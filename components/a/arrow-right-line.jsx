import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mqzza6b1l.css';
import '../../css/d/das20s2ez.css';
import '../../css/x/xao2ebc6f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="mqzza6b1l"/><path class="das20s2ez"/><path class="xao2ebc6f"/></g>`,
		"fallback": "kineticons:arrow-right-line",
	});
}

export default Component;
