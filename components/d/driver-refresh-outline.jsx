import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/ca6k0cc6m.css';
import '../../css/u/uoqm1ozwc.css';
import '../../css/v/vuszj6osm.css';
import '../../css/u/u6x-xmiwi.css';
import '../../css/v/vv2fjy3wh.css';
import '../../css/q/qqyqqccfz.css';
import '../../css/a/a1a3ct7vu.css';
import '../../css/g/g7k0fjbri.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ca6k0cc6m"/><path class="uoqm1ozwc"/><path class="vuszj6osm"/><path class="u6x-xmiwi"/><path class="vv2fjy3wh"/><path class="qqyqqccfz"/><path class="a1a3ct7vu"/><path class="g7k0fjbri"/></g>`,
		"fallback": "fmicon:driver-refresh-outline",
	});
}

export default Component;
