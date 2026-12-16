import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/l/lf5b-ybun.css';
import '../../css/w/w2u8qdb8k.css';
import '../../css/m/mluxgnb-a.css';
import '../../css/l/l9lv5_bcf.css';
import '../../css/p/pmomucbyv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="lf5b-ybun wm-k"/><path class="w2u8qdb8k wm-a"/><path class="mluxgnb-a wm-shadow"/><path class="l9lv5_bcf wm-k"/><path class="pmomucbyv wm-a"/></g>`,
		"fallback": "withicons:scan-qr-code-engrave",
	});
}

export default Component;
