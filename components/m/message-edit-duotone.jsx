import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/vx2-p1bjy.css';
import '../../css/t/tpg3yjb5n.css';
import '../../css/w/wcom18j_x.css';
import '../../css/e/e5zzp3bbe.css';
import '../../css/p/pkegixqou.css';
import '../../css/j/jq0ive4es.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="vx2-p1bjy"/><path class="tpg3yjb5n"/><path class="wcom18j_x"/></g><path class="e5zzp3bbe"/><path class="pkegixqou"/><path class="jq0ive4es"/></g>`,
		"fallback": "fmicon:message-edit-duotone",
	});
}

export default Component;
