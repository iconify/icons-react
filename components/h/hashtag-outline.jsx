import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/q/qteupx2lj.css';
import '../../css/z/zs_xwf8ek.css';
import '../../css/i/inohkecgz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="qteupx2lj"/><path class="zs_xwf8ek"/><path class="inohkecgz"/></g>`,
		"fallback": "fmicon:hashtag-outline",
	});
}

export default Component;
