import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/s/seimx55im.css';
import '../../css/a/asrbn1ldg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="seimx55im"/><path transform="matrix(.52 0 0 .52 5.76 5.76)" class="asrbn1ldg"/></g>`,
		"fallback": "kubai-line:circle-chevron-left",
	});
}

export default Component;
