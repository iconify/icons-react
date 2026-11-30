import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/za2888pju.css';
import '../../css/w/wd-b0c95c.css';
import '../../css/z/zfl34yb4x.css';
import '../../css/n/nm1xkly5b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="za2888pju"/><path class="wd-b0c95c"/><path class="zfl34yb4x"/><path class="nm1xkly5b"/></g>`,
		"fallback": "kubai-line:castle",
	});
}

export default Component;
