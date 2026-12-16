import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/m/mg596pbmj.css';
import '../../css/x/xye2tmthy.css';
import '../../css/s/svmuqybkv.css';
import '../../css/a/aryg9kbyv.css';
import '../../css/m/mhpdqyxhf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="mg596pbmj wm-k"/><path class="wm-a xye2tmthy"/><path class="svmuqybkv wm-shadow"/><path class="aryg9kbyv wm-k"/><path class="mhpdqyxhf wm-a"/></g>`,
		"fallback": "withicons:bring-to-front-engrave",
	});
}

export default Component;
