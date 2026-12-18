import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/h17d9ibbl.css';
import '../../css/q/q8d-bcb5b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="h17d9ibbl"/><path class="q8d-bcb5b"/></g>`,
		"fallback": "kubai-line:chart-radar",
	});
}

export default Component;
