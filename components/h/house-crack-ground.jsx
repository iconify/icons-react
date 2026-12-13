import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kfn9orbmx.css';
import '../../css/j/jg2ki3bvc.css';
import '../../css/d/dm6esqszi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="kfn9orbmx"/><path class="jg2ki3bvc"/><path class="dm6esqszi"/></g>`,
		"fallback": "lucide:house-crack-ground",
	});
}

export default Component;
