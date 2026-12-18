import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a18_47b5t.css';
import '../../css/p/peiq2hfxm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="a18_47b5t"/><circle class="peiq2hfxm"/></g>`,
		"fallback": "nodo:computer-vision",
	});
}

export default Component;
