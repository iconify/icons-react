import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uqaf1ibwn.css';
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
		"content": `<g class="hntgybcog"><path class="uqaf1ibwn"/><path class="clndewbrl"/><path class="b4jl2ebaz"/></g>`,
		"fallback": "fmicon:triangle-broken",
	});
}

export default Component;
