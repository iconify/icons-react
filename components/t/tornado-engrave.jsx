import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/a/av8jtybud.css';
import '../../css/t/tblqdxbdi.css';
import '../../css/t/tdr4iibgq.css';
import '../../css/m/m3e7ysbww.css';
import '../../css/o/o-831lb1q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="av8jtybud wm-k"/><path class="tblqdxbdi wm-a"/><path class="tdr4iibgq wm-shadow"/><path class="m3e7ysbww wm-k"/><path class="o-831lb1q wm-a"/></g>`,
		"fallback": "withicons:tornado-engrave",
	});
}

export default Component;
