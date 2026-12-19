import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mos8oxbot.css';
import '../../css/c/cqm35ob4n.css';
import '../../css/g/g6uf5kb_t.css';
import '../../css/d/dmnwtybho.css';
import '../../css/j/jkpt-f00q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mos8oxbot"/><path class="cqm35ob4n"/><path class="g6uf5kb_t"/><path class="dmnwtybho"/><path class="jkpt-f00q"/></g>`,
		"fallback": "fmicon:3d-rotate-twotone",
	});
}

export default Component;
