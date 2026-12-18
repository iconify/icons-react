import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kjw6zibkz.css';
import '../../css/h/hee7s1d-o.css';
import '../../css/d/d97m5xaqr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="kjw6zibkz"/><path class="hee7s1d-o"/><path class="d97m5xaqr"/></g>`,
		"fallback": "kubai-line:pen",
	});
}

export default Component;
