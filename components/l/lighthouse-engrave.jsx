import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/l/lt4qyzewz.css';
import '../../css/t/tpsb2118p.css';
import '../../css/a/acp1sibuh.css';
import '../../css/a/aghabdc3x.css';
import '../../css/r/rfrj91tvg.css';
import '../../css/a/a72-vcbbk.css';
import '../../css/u/uy9x_eb7x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="lt4qyzewz wm-k"/><path class="tpsb2118p wm-a"/><path class="acp1sibuh wm-s"/><path class="aghabdc3x wm-shadow"/><path class="rfrj91tvg wm-k"/><path class="a72-vcbbk wm-a"/><path class="uy9x_eb7x wm-s"/></g>`,
		"fallback": "withicons:lighthouse-engrave",
	});
}

export default Component;
