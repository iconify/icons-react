import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gp_8x1bzb.css';
import '../../css/c/com_qxfmn.css';
import '../../css/j/jgw-fubtm.css';
import '../../css/s/szbf8bc0t.css';
import '../../css/z/zd9vm-buv.css';
import '../../css/o/o8cdkyegc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="gp_8x1bzb"><path class="com_qxfmn"/><path class="jgw-fubtm"/><path class="szbf8bc0t"/><path class="zd9vm-buv"/><path class="o8cdkyegc"/></g>`,
		"fallback": "kubai-line:chart-waterfall",
	});
}

export default Component;
