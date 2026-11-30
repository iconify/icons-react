import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s53brs6cx.css';
import '../../css/w/wk71u3b5k.css';
import '../../css/w/wc416ovia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="s53brs6cx"/><path class="wk71u3b5k"/><path class="wc416ovia"/></g>`,
		"fallback": "kubai-line:cpu",
	});
}

export default Component;
