import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/o/odoanjnnv.css';
import '../../css/r/re0nqtmgs.css';
import '../../css/t/tgu6v5biq.css';
import '../../css/f/fmkirgbjd.css';
import '../../css/r/re7owikkk.css';
import '../../css/q/qk31hgi4u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="odoanjnnv wm-k"/><path class="re0nqtmgs wm-a"/><path class="tgu6v5biq wm-shadow"/><path class="fmkirgbjd wm-k"/><path class="re7owikkk wm-k"/><path class="qk31hgi4u wm-a"/></g>`,
		"fallback": "withicons:cow-engrave",
	});
}

export default Component;
