import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/ebp548b4r.css';
import '../../css/a/asiyx6b6t.css';
import '../../css/z/zpypx1bdx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ebp548b4r"/><path class="asiyx6b6t"/><path class="zpypx1bdx"/></g>`,
		"fallback": "kubai-line:vote",
	});
}

export default Component;
