import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/o/os-ar-cbf.css';
import '../../css/m/mn2cxspon.css';
import '../../css/c/cjfobebkz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="os-ar-cbf"/><path class="mn2cxspon"/><path class="cjfobebkz"/></g>`,
		"fallback": "fmicon:line-arrow-left-broken",
	});
}

export default Component;
