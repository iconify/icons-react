import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qna3lz_ju.css';
import '../../css/s/s-xpyac_b.css';
import '../../css/y/y5tcg2b8f.css';
import '../../css/p/pfr8btbpg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="qna3lz_ju"/><path class="s-xpyac_b"/><path class="y5tcg2b8f"/><path class="pfr8btbpg"/></g>`,
		"fallback": "kubai-line:database-backup",
	});
}

export default Component;
