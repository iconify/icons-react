import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z_-gpv0fe.css';
import '../../css/q/q2rxmacnc.css';
import '../../css/x/x9p03hedn.css';
import '../../css/n/n520m-fae.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="z_-gpv0fe"/><path class="q2rxmacnc"/><path class="x9p03hedn"/><path class="n520m-fae"/></g>`,
		"fallback": "fmicon:bag-2-twotone",
	});
}

export default Component;
