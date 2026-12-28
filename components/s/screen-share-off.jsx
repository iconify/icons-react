import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/oi_cdcblp.css';
import '../../css/x/xtfbkkbsq.css';
import '../../css/d/dtijohfzu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="oi_cdcblp"/><path class="xtfbkkbsq"/><path class="dtijohfzu"/></g>`,
		"fallback": "kubai-line:screen-share-off",
	});
}

export default Component;
