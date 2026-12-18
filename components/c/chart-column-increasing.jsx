import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gp_8x1bzb.css';
import '../../css/c/com_qxfmn.css';
import '../../css/h/h4pi03bmp.css';
import '../../css/w/wbxziabcm.css';
import '../../css/d/d40skx0ji.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="gp_8x1bzb"><path class="com_qxfmn"/><path class="h4pi03bmp"/><path class="wbxziabcm"/><path class="d40skx0ji"/></g>`,
		"fallback": "kubai-line:chart-column-increasing",
	});
}

export default Component;
