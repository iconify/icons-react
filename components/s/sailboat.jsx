import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/aitz_4enm.css';
import '../../css/a/ab4yrimvg.css';
import '../../css/m/my8fwyb9d.css';
import '../../css/f/fasu037hs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="aitz_4enm"/><path class="ab4yrimvg"/><path class="my8fwyb9d"/><path class="fasu037hs"/></g>`,
		"fallback": "kubai-line:sailboat",
	});
}

export default Component;
