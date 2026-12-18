import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/j22nazbmp.css';
import '../../css/s/sgv4dtb4n.css';
import '../../css/i/iuhx9hbbg.css';
import '../../css/o/oie4v0baq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="j22nazbmp"/><path class="sgv4dtb4n"/><path class="iuhx9hbbg"/><path class="oie4v0baq"/></g>`,
		"fallback": "kubai-line:split-view",
	});
}

export default Component;
