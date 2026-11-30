import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/m9d5s0qxt.css';
import '../../css/t/t2tup5tmx.css';
import '../../css/x/x1kx8wb6n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="m9d5s0qxt"/><path class="t2tup5tmx"/><path class="x1kx8wb6n"/></g>`,
		"fallback": "kubai-line:replace",
	});
}

export default Component;
