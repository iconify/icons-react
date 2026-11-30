import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/m8cf4vb5m.css';
import '../../css/t/tgvfhnabb.css';
import '../../css/x/x3vlswf_l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="m8cf4vb5m"/><path class="tgvfhnabb"/><path class="x3vlswf_l"/></g>`,
		"fallback": "kubai-line:gallery-horizontal",
	});
}

export default Component;
