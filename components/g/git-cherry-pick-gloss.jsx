import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/m/m_nzxacxj.css';
import '../../css/i/i8n-9fier.css';
import '../../css/q/qirngnbcc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="m_nzxacxj wm-k"/><path class="i8n-9fier wm-a"/><path class="qirngnbcc wm-s"/></g>`,
		"fallback": "withicons:git-cherry-pick-gloss",
	});
}

export default Component;
