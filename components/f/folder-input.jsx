import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ygi16sbka.css';
import '../../css/p/pv165b9hq.css';
import '../../css/w/wr9zsobfr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ygi16sbka"/><path class="pv165b9hq"/><path class="wr9zsobfr"/></g>`,
		"fallback": "kubai-line:folder-input",
	});
}

export default Component;
