import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kltw1dbti.css';
import '../../css/k/kv0-jmbme.css';
import '../../css/x/xcjy6qbvj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="kltw1dbti"/><path class="kv0-jmbme"/><path class="xcjy6qbvj"/></g>`,
		"fallback": "kubai-line:archive",
	});
}

export default Component;
