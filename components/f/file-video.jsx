import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/v/vo4qmf9cp.css';
import '../../css/h/h5yspl0zz.css';
import '../../css/m/mdt2u9s_f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="vo4qmf9cp"/><path class="h5yspl0zz"/><path class="mdt2u9s_f"/></g>`,
		"fallback": "matita:file-video",
	});
}

export default Component;
