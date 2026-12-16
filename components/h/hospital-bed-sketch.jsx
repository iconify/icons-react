import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/s/ssm2qobej.css';
import '../../css/j/j1y4yzbpt.css';
import '../../css/j/joar0kbzz.css';
import '../../css/n/n2uoxr88c.css';
import '../../css/d/dkd_gj-6p.css';
import '../../css/n/n1sagcc-c.css';
import '../../css/x/xxh4txg3n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="ssm2qobej"/><path class="j1y4yzbpt wm-k"/><path class="joar0kbzz wm-a"/><path class="n2uoxr88c wm-s"/><path class="dkd_gj-6p wm-k"/><path class="n1sagcc-c wm-a"/><path class="wm-s xxh4txg3n"/></g>`,
		"fallback": "withicons:hospital-bed-sketch",
	});
}

export default Component;
