import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/u9ggxib3u.css';
import '../../css/o/olfobu8hf.css';
import '../../css/w/wd2_nccvx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="u9ggxib3u"/><path class="olfobu8hf"/><path class="wd2_nccvx"/></g>`,
		"fallback": "kubai-line:tree-palm",
	});
}

export default Component;
