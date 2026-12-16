import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/k/k1s5_fbuz.css';
import '../../css/q/qf_924fky.css';
import '../../css/e/ep3sutdtp.css';
import '../../css/e/ewj_elbwa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="k1s5_fbuz"/><path class="qf_924fky wm-shadow"/><path class="ep3sutdtp"/><path class="ewj_elbwa"/></g>`,
		"fallback": "withicons:tram-front-engrave",
	});
}

export default Component;
