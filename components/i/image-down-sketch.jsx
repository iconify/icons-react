import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/j/jn2vspb3q.css';
import '../../css/m/m67yhvs0t.css';
import '../../css/l/l5v5njbzx.css';
import '../../css/v/v_ofkwwdw.css';
import '../../css/u/uablfeq_c.css';
import '../../css/c/cix7ki41z.css';
import '../../css/q/qbn0fnz3u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="jn2vspb3q"/><path class="m67yhvs0t wm-k"/><path class="l5v5njbzx wm-a"/><path class="v_ofkwwdw wm-s"/><path class="uablfeq_c wm-k"/><path class="cix7ki41z wm-a"/><path class="qbn0fnz3u wm-s"/></g>`,
		"fallback": "withicons:image-down-sketch",
	});
}

export default Component;
