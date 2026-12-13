import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sb2ghkbji.css';
import '../../css/m/mzas6cb2g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="sb2ghkbji"/><rect class="mzas6cb2g"/></g>`,
		"fallback": "meteor-icons:video",
	});
}

export default Component;
