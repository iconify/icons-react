import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n9h_fzlbt.css';
import '../../css/e/ehrv1xgdc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="n9h_fzlbt"/><path class="ehrv1xgdc"/></g>`,
		"fallback": "tabler:semi-trailer",
	});
}

export default Component;
