import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgqnbny2u.css';
import '../../css/o/oud4hipiw.css';
import '../../css/b/bgfculk0x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jgqnbny2u"/><path class="oud4hipiw"/><path class="bgfculk0x"/></g>`,
		"fallback": "nodo:layers",
	});
}

export default Component;
