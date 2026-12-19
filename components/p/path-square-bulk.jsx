import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c1gmvpbxq.css';
import '../../css/g/gzn_f-p6u.css';
import '../../css/o/oknge-hxl.css';
import '../../css/i/i6_0l0yog.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="c1gmvpbxq"/><path class="gzn_f-p6u"/><path class="oknge-hxl"/><path class="i6_0l0yog"/></g>`,
		"fallback": "fmicon:path-square-bulk",
	});
}

export default Component;
