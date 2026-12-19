import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/txben-bvn.css';
import '../../css/l/ltnbusigs.css';
import '../../css/r/rsrhfac5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="txben-bvn"/><path class="ltnbusigs"/><path class="rsrhfac5n"/></g>`,
		"fallback": "fmicon:heart-slash-twotone",
	});
}

export default Component;
