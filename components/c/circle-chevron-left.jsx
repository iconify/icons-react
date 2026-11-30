import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/q/q-mhogb-d.css';
import '../../css/z/zpcwb5bjo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="q-mhogb-d"/><path transform="matrix(.52 0 0 .52 5.76 5.76)" class="zpcwb5bjo"/></g>`,
		"fallback": "kubai-line:circle-chevron-left",
	});
}

export default Component;
