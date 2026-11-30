import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/scxfnsbbp.css';
import '../../css/v/vut_zbipe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="scxfnsbbp"/><path class="vut_zbipe"/></g>`,
		"fallback": "kubai-line:street-lamp",
	});
}

export default Component;
