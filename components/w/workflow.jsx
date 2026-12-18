import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dlja4ky5z.css';
import '../../css/z/zv9amn04m.css';
import '../../css/s/sk7p9q68l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="dlja4ky5z"/><path class="zv9amn04m"/><path class="sk7p9q68l"/></g>`,
		"fallback": "kubai-line:workflow",
	});
}

export default Component;
