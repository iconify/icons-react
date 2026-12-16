import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/c/cqo824_fs.css';
import '../../css/m/mi5mk-bui.css';
import '../../css/k/kesechb0w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="cqo824_fs"/><path class="mi5mk-bui wm-k"/><path class="kesechb0w wm-a"/></g>`,
		"fallback": "withicons:smartphone-lock-sketch",
	});
}

export default Component;
