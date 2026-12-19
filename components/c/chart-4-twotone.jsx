import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vbrll6dor.css';
import '../../css/u/uul5lobil.css';
import '../../css/z/zispgrbmf.css';
import '../../css/p/pcq9g-bhb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vbrll6dor"/><path class="uul5lobil"/><path class="zispgrbmf"/><path class="pcq9g-bhb"/></g>`,
		"fallback": "fmicon:chart-4-twotone",
	});
}

export default Component;
