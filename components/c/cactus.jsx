import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/i3c4-3hbx.css';
import '../../css/r/rscnu7b9l.css';
import '../../css/b/b-pa-7bjz.css';
import '../../css/k/kztw_db4s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="i3c4-3hbx"/><path class="rscnu7b9l"/><path class="b-pa-7bjz"/><path class="kztw_db4s"/></g>`,
		"fallback": "kubai-line:cactus",
	});
}

export default Component;
