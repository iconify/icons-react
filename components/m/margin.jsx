import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/k0crmlbsu.css';
import '../../css/k/kn5hedb1l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="k0crmlbsu"/><path class="kn5hedb1l"/></g>`,
		"fallback": "kubai-line:margin",
	});
}

export default Component;
