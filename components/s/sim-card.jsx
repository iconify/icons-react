import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_2lkqbxb.css';
import '../../css/g/gi26tlbzu.css';
import '../../css/j/jtazsgu3v.css';
import '../../css/x/xlli3_70b.css';
import '../../css/i/ih3jvhcvj.css';
import '../../css/v/vph-4mbdw.css';
import '../../css/w/wdphd8b3t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="t_2lkqbxb"><path class="gi26tlbzu wm-shadow"/><path class="jtazsgu3v"/><path class="xlli3_70b"/><path class="ih3jvhcvj"/><path class="vph-4mbdw wm-shine"/><path class="wdphd8b3t wm-deco"/></g>`,
		"fallback": "withicons-sticker:sim-card",
	});
}

export default Component;
