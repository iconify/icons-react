import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mi2ev9yqz.css';
import '../../css/v/v036dzbyy.css';
import '../../css/p/ps9quvbcy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mi2ev9yqz"/><path class="v036dzbyy"/><path class="ps9quvbcy"/></g>`,
		"fallback": "fmicon:receipt-2-2-twotone",
	});
}

export default Component;
