import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jajf_bcgi.css';
import '../../css/u/uwzpwlr0p.css';
import '../../css/s/sk7p9q68l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="jajf_bcgi"/><path class="uwzpwlr0p"/><path class="sk7p9q68l"/></g>`,
		"fallback": "kubai-line:workflow",
	});
}

export default Component;
