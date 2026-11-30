import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/o18-y6wax.css';
import '../../css/j/jjrtgwb3z.css';
import '../../css/p/p5jr2jo9a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="o18-y6wax"/><path class="jjrtgwb3z"/><path class="p5jr2jo9a"/></g>`,
		"fallback": "kubai-line:mouse-pointer-ban",
	});
}

export default Component;
