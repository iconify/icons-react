import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s68xbstxf.css';
import '../../css/k/k1941-w7m.css';
import '../../css/p/paci1yocx.css';
import '../../css/f/fxm8_spjx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="s68xbstxf"/><path class="k1941-w7m"/><path class="paci1yocx"/><path class="fxm8_spjx"/></g>`,
		"fallback": "kubai-line:mail-search",
	});
}

export default Component;
