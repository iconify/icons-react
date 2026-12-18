import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h3hn4gc3d.css';
import '../../css/m/mnisd0blk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="h3hn4gc3d"/><path class="mnisd0blk"/></g>`,
		"fallback": "nodo:firewood",
	});
}

export default Component;
