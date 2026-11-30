import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/f6gmqybih.css';
import '../../css/r/raug5lbyg.css';
import '../../css/i/it6wu4bhs.css';
import '../../css/h/hl5nfm4hk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="f6gmqybih"/><path class="raug5lbyg"/><path class="it6wu4bhs"/><path class="hl5nfm4hk"/></g>`,
		"fallback": "kubai-line:git-branch",
	});
}

export default Component;
