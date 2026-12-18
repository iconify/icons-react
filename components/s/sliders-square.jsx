import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/s/sul8xtbfm.css';
import '../../css/j/j5r08obms.css';
import '../../css/s/szh49w9rv.css';
import '../../css/i/is286ukcc.css';
import '../../css/v/vni-hvbdv.css';
import '../../css/y/y846ubcbr.css';
import '../../css/y/yd_h9tb2j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="sul8xtbfm"/><path class="j5r08obms"/><path class="szh49w9rv"/><path class="is286ukcc"/><path class="vni-hvbdv"/><path class="y846ubcbr"/><path class="yd_h9tb2j"/></g>`,
		"fallback": "biskit:sliders-square",
	});
}

export default Component;
