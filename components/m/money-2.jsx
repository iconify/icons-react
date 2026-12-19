import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/a/a_3o88bxn.css';
import '../../css/j/jl2tn1bar.css';
import '../../css/u/upy557b6t.css';
import '../../css/o/oh7o3615q.css';
import '../../css/b/b158wtbeh.css';
import '../../css/z/zqch5wbij.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="a_3o88bxn"/><path class="jl2tn1bar"/><path class="upy557b6t"/><path class="oh7o3615q"/><path class="b158wtbeh"/><path class="zqch5wbij"/></g>`,
		"fallback": "fmicon:money-2",
	});
}

export default Component;
