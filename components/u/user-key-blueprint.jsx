import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/u/uecgthbqk.css';
import '../../css/j/jn9e_rbst.css';
import '../../css/l/l3uhytb6s.css';
import '../../css/g/gr51g0biu.css';
import '../../css/c/c1z3e21qj.css';
import '../../css/c/c6mo7m0bg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="uecgthbqk wm-deco"/><path class="jn9e_rbst wm-deco"/><path class="l3uhytb6s wm-deco"/><path class="gr51g0biu wm-k"/><path class="c1z3e21qj wm-s"/><path class="c6mo7m0bg wm-k"/></g>`,
		"fallback": "withicons:user-key-blueprint",
	});
}

export default Component;
