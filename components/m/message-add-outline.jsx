import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z1trlfhuz.css';
import '../../css/k/kp4utdbou.css';
import '../../css/u/u8rgk3_wq.css';
import '../../css/g/gjwt0nb8w.css';
import '../../css/l/ljtrztbdy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="z1trlfhuz"/><path class="kp4utdbou"/><path class="u8rgk3_wq"/><path class="gjwt0nb8w"/><path class="ljtrztbdy"/></g>`,
		"fallback": "fmicon:message-add-outline",
	});
}

export default Component;
