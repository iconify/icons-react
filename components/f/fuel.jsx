import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/obipuszoe.css';
import '../../css/w/wz1lycbws.css';
import '../../css/m/mc5om-8zw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="obipuszoe"/><path class="wz1lycbws"/><path class="mc5om-8zw"/></g>`,
		"fallback": "kubai-line:fuel",
	});
}

export default Component;
