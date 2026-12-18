import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h01tyzbfu.css';
import '../../css/c/c770yohlo.css';
import '../../css/g/gkwp87gro.css';
import '../../css/m/m_bf7_bva.css';
import '../../css/y/yk127xb-a.css';
import '../../css/o/ofy2o6fei.css';
import '../../css/a/ayxnm18un.css';
import '../../css/k/kidyotgju.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="h01tyzbfu"><circle class="c770yohlo"/><path class="gkwp87gro"/><path class="m_bf7_bva"/><path class="yk127xb-a"/><path class="ofy2o6fei"/><path class="ayxnm18un"/><path class="kidyotgju"/></g>`,
		"fallback": "biskit:volume-knob",
	});
}

export default Component;
