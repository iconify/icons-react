import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dl1pcl4yi.css';
import '../../css/b/b9bhaxb2v.css';
import '../../css/v/v8vtu966j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="dl1pcl4yi"/><path class="b9bhaxb2v"/><path class="v8vtu966j"/></g>`,
		"fallback": "kubai-line:pi",
	});
}

export default Component;
