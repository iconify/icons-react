import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zpk_s7b3d.css';
import '../../css/p/p30ru47ae.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="zpk_s7b3d"/><path class="p30ru47ae"/></g>`,
		"fallback": "kubai-line:cube",
	});
}

export default Component;
