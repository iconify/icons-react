import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tyx-v6y1r.css';
import '../../css/r/row_ybc2f.css';
import '../../css/k/kdown3bbh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tyx-v6y1r"/><path class="row_ybc2f"/><path class="kdown3bbh"/></g>`,
		"fallback": "biskit:edit-circle",
	});
}

export default Component;
