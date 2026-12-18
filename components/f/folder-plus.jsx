import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rokstmcoe.css';
import '../../css/p/pv165b9hq.css';
import '../../css/m/mvd0ddb6b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="rokstmcoe"/><path class="pv165b9hq"/><path class="mvd0ddb6b"/></g>`,
		"fallback": "kubai-line:folder-plus",
	});
}

export default Component;
