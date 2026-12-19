import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/umiyr4-1v.css';
import '../../css/a/azo_sacna.css';
import '../../css/b/bxsm9wxzc.css';
import '../../css/g/glwkzrbxi.css';
import '../../css/v/vve7qgfdt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="umiyr4-1v"/><path class="azo_sacna"/><path class="bxsm9wxzc"/><path class="glwkzrbxi"/><path class="vve7qgfdt"/></g>`,
		"fallback": "fmicon:document-copy-twotone",
	});
}

export default Component;
