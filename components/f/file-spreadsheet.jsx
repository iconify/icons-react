import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nvg121b4e.css';
import '../../css/z/z29y4yt5m.css';
import '../../css/q/qeydr2wng.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="nvg121b4e"/><path class="z29y4yt5m"/><path class="qeydr2wng"/></g>`,
		"fallback": "kubai-line:file-spreadsheet",
	});
}

export default Component;
