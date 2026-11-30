import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tklbr1gge.css';
import '../../css/k/kw5m91bzw.css';
import '../../css/q/qza_qbsdo.css';
import '../../css/v/vi6y1lb4b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="tklbr1gge"/><path class="kw5m91bzw"/><path class="qza_qbsdo"/><path class="vi6y1lb4b"/></g>`,
		"fallback": "kineticons:layer-arrow-up-duotone",
	});
}

export default Component;
