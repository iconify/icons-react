import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dfdznmv6n.css';
import '../../css/m/m5b1pvzzl.css';
import '../../css/c/cxy4f1bbb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dfdznmv6n"/><path class="m5b1pvzzl"/><path class="cxy4f1bbb"/></g>`,
		"fallback": "fmicon:element-2-twotone",
	});
}

export default Component;
