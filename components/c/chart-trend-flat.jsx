import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/z8ulf1b7f.css';
import '../../css/p/p1h5zccep.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="z8ulf1b7f"/><path class="p1h5zccep"/></g>`,
		"fallback": "tabler:chart-trend-flat",
	});
}

export default Component;
