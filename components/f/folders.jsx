import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lsdzv-bsb.css';
import '../../css/v/vu_8u4buf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lsdzv-bsb"/><path class="vu_8u4buf"/></g>`,
		"fallback": "nodo:folders",
	});
}

export default Component;
