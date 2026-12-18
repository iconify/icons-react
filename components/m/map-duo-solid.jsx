import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zr9vd4-ii.css';
import '../../css/j/jtf1yobjd.css';
import '../../css/w/w6gs9-55b.css';
import '../../css/p/pir-yvfjg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="zr9vd4-ii"><path class="jtf1yobjd"/><path class="w6gs9-55b"/></g><path clip-rule="evenodd" class="pir-yvfjg"/>`,
		"fallback": "pikaicons:map-duo-solid",
	});
}

export default Component;
