import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/d6jc_y31t.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/c/clndewbrl.css';
import '../../css/b/b4jl2ebaz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="d6jc_y31t"/><g class="n52mgrb1s"><path class="clndewbrl"/><path class="b4jl2ebaz"/></g></g>`,
		"fallback": "fmicon:triangle-twotone",
	});
}

export default Component;
