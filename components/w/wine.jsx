import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gp-626b5s.css';
import '../../css/u/utgyl82ho.css';
import '../../css/o/oeqgjbb3s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="gp-626b5s"/><path class="utgyl82ho"/><path class="oeqgjbb3s"/></g>`,
		"fallback": "kubai-line:wine",
	});
}

export default Component;
