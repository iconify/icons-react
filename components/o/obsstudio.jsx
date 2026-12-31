import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dg5_obbze.css';
import '../../css/g/g4afxdb8k.css';
import '../../css/l/lzfe2tbtn.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dg5_obbze"/><path class="g4afxdb8k"/><path class="lzfe2tbtn"/>`,
		"fallback": "devicon:obsstudio",
	});
}

export default Component;
