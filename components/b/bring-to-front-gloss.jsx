import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/g/goi8fb4yg.css';
import '../../css/q/q7sr1nb-f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="goi8fb4yg wm-k"/><path class="q7sr1nb-f wm-a"/></g>`,
		"fallback": "withicons:bring-to-front-gloss",
	});
}

export default Component;
