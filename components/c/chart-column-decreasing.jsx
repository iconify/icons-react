import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gp_8x1bzb.css';
import '../../css/c/com_qxfmn.css';
import '../../css/c/cajt4xbio.css';
import '../../css/w/wbxziabcm.css';
import '../../css/t/t5fbf9b5h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="gp_8x1bzb"><path class="com_qxfmn"/><path class="cajt4xbio"/><path class="wbxziabcm"/><path class="t5fbf9b5h"/></g>`,
		"fallback": "kubai-line:chart-column-decreasing",
	});
}

export default Component;
