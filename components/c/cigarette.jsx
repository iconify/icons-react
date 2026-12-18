import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/of4v19wqj.css';
import '../../css/b/b4k0smbsg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="of4v19wqj"/><line x1="7.5" x2="7.5" y1="13" y2="18"/><path class="b4k0smbsg"/></g>`,
		"fallback": "nodo:cigarette",
	});
}

export default Component;
