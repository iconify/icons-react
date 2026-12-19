import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tfjgw4kwe.css';
import '../../css/i/i3d673_ku.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tfjgw4kwe"/><path class="i3d673_ku"/></g>`,
		"fallback": "fmicon:medal-twotone",
	});
}

export default Component;
