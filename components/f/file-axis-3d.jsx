import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g96h_1f8l.css';
import '../../css/k/k9x096b7p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="g96h_1f8l"/><path class="k9x096b7p"/></g>`,
		"fallback": "hugeicons:file-axis-3d",
	});
}

export default Component;
