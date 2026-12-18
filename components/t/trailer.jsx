import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zv6d6yb6t.css';
import '../../css/r/rccafab5y.css';
import '../../css/g/ggkkd5b4i.css';
import '../../css/f/fjj95tb2l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="zv6d6yb6t"/><path class="rccafab5y"/><path class="ggkkd5b4i"/><path class="fjj95tb2l"/></g>`,
		"fallback": "kubai-line:trailer",
	});
}

export default Component;
