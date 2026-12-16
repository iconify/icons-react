import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/e/ecprkacfe.css';
import '../../css/x/xz_lg8k6q.css';
import '../../css/n/nmbqfzb3f.css';
import '../../css/l/l-r2e4a3l.css';
import '../../css/t/tvhncfcro.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="ecprkacfe"/><path class="wm-k xz_lg8k6q"/><path class="nmbqfzb3f wm-a"/><path class="l-r2e4a3l wm-k"/><path class="tvhncfcro wm-a"/></g>`,
		"fallback": "withicons:ant-sketch",
	});
}

export default Component;
