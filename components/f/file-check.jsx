import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bdfd9dg7i.css';
import '../../css/v/vft0ptgll.css';
import '../../css/c/c48ahdn6d.css';
import '../../css/w/wy_67ibjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="bdfd9dg7i"/><path class="vft0ptgll"/><path class="c48ahdn6d"/><path class="wy_67ibjc"/></g>`,
		"fallback": "kubai-line:file-check",
	});
}

export default Component;
