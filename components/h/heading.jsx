import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/scryy9bur.css';
import '../../css/w/w8xh5sbeq.css';
import '../../css/p/pxm31nsma.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="scryy9bur"/><path class="w8xh5sbeq"/><path class="pxm31nsma"/></g>`,
		"fallback": "biskit:heading",
	});
}

export default Component;
