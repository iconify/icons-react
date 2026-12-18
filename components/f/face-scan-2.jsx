import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/k/kgb8_fb2j.css';
import '../../css/s/svq1fbj8x.css';
import '../../css/h/hb-fe_b9b.css';
import '../../css/f/f40q3rdhn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="kgb8_fb2j"/><path class="svq1fbj8x"/><path class="hb-fe_b9b"/><path class="f40q3rdhn"/></g>`,
		"fallback": "biskit:face-scan-2",
	});
}

export default Component;
