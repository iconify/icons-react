import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/ccwq2bv8i.css';
import '../../css/p/pu91j7b9t.css';
import '../../css/x/xd2okf5_r.css';
import '../../css/f/fedpg_vtg.css';
import '../../css/u/un9xd1qen.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ccwq2bv8i"/><path class="pu91j7b9t"/><path class="xd2okf5_r"/><path class="fedpg_vtg"/><path class="un9xd1qen"/></g>`,
		"fallback": "fmicon:textalign-left-broken",
	});
}

export default Component;
