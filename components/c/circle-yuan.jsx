import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/s/seimx55im.css';
import '../../css/w/wnvk7ac4l.css';
import '../../css/u/uf3pvjbjj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="seimx55im"/><path transform="matrix(.56 0 0 .56 5.28 5.28)" class="wnvk7ac4l"/><path transform="matrix(.56 0 0 .56 5.28 5.28)" class="uf3pvjbjj"/></g>`,
		"fallback": "kubai-line:circle-yuan",
	});
}

export default Component;
