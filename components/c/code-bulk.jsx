import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c1gmvpbxq.css';
import '../../css/e/eeg2a8buy.css';
import '../../css/k/kfz6bsbkb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="c1gmvpbxq"/><path class="eeg2a8buy"/><path class="kfz6bsbkb"/></g>`,
		"fallback": "fmicon:code-bulk",
	});
}

export default Component;
