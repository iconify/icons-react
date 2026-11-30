import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ywfa-8bzf.css';
import '../../css/z/zvwj1nbbq.css';
import '../../css/i/is6elacje.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ywfa-8bzf"/><path class="zvwj1nbbq"/><path class="is6elacje"/></g>`,
		"fallback": "kubai-line:panel-bottom-close",
	});
}

export default Component;
