import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/k/kbwlshjxa.css';
import '../../css/o/oic229nol.css';
import '../../css/c/cw4ow1_rp.css';
import '../../css/n/nxp88eb5o.css';
import '../../css/c/cnswdibfj.css';
import '../../css/p/p32pprsyd.css';
import '../../css/x/x7u66naci.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="kbwlshjxa"/><path class="oic229nol"/><path class="cw4ow1_rp"/><path class="nxp88eb5o"/><path class="cnswdibfj"/><path class="p32pprsyd"/><path class="x7u66naci"/></g>`,
		"fallback": "matita:thermometer-snowflake",
	});
}

export default Component;
