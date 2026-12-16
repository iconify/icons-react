import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/f/f2u9f3kjo.css';
import '../../css/l/lana_weph.css';
import '../../css/p/petj3ybnh.css';
import '../../css/g/gryjulb-z.css';
import '../../css/r/r1a8bxbdz.css';
import '../../css/n/nmio1cqud.css';
import '../../css/g/gi2cdmk3f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="f2u9f3kjo wm-deco"/><path class="lana_weph wm-deco"/><path class="petj3ybnh wm-deco"/><path class="gryjulb-z wm-k"/><path class="r1a8bxbdz wm-a"/><path class="nmio1cqud wm-k"/><path class="gi2cdmk3f wm-a"/></g>`,
		"fallback": "withicons:rotate-3d-blueprint",
	});
}

export default Component;
