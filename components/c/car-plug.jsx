import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/h4n4tfu6w.css';
import '../../css/x/xenr55hzn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="h4n4tfu6w"/><circle class="xenr55hzn"/></g>`,
		"fallback": "lucide:car-plug",
	});
}

export default Component;
