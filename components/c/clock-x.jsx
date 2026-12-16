import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/ram3dfbvt.css';
import '../../css/y/yfobi5bpe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ram3dfbvt"/><path class="yfobi5bpe"/></g>`,
		"fallback": "lucide:clock-x",
	});
}

export default Component;
