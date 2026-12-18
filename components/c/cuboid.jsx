import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bwfs0mcvv.css';
import '../../css/o/ocy_5ubri.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="bwfs0mcvv"/><path class="ocy_5ubri"/></g>`,
		"fallback": "kubai-line:cuboid",
	});
}

export default Component;
