import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/n/nvd50gbts.css';
import '../../css/u/ugjev9ekp.css';
import '../../css/v/vf85toobe.css';
import '../../css/k/k4jpfru8n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="nvd50gbts"/><path class="ugjev9ekp"/><path class="vf85toobe"/><path class="k4jpfru8n"/></g>`,
		"fallback": "matita:file-spreadsheet",
	});
}

export default Component;
