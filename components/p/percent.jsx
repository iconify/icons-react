import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/py9d0lp9h.css';
import '../../css/j/jujagsblc.css';
import '../../css/g/gk2q9hcyz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="py9d0lp9h"/><path class="jujagsblc"/><path class="gk2q9hcyz"/></g>`,
		"fallback": "kubai-line:percent",
	});
}

export default Component;
