import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/d7n_wzkrt.css';
import '../../css/l/l9ncz-1ob.css';
import '../../css/d/d5swhkwkw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="d7n_wzkrt"/><path class="l9ncz-1ob"/><path class="d5swhkwkw"/></g>`,
		"fallback": "kubai-line:search-slash",
	});
}

export default Component;
