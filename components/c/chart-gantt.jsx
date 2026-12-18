import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gp_8x1bzb.css';
import '../../css/c/com_qxfmn.css';
import '../../css/t/tf3ezeuxn.css';
import '../../css/x/x_cjzebky.css';
import '../../css/h/html0lwho.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="gp_8x1bzb"><path class="com_qxfmn"/><path class="tf3ezeuxn"/><path class="x_cjzebky"/><path class="html0lwho"/></g>`,
		"fallback": "kubai-line:chart-gantt",
	});
}

export default Component;
