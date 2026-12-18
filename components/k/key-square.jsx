import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/p/p5d-0pbnv.css';
import '../../css/t/tlmd5o5jm.css';
import '../../css/t/tcyax-nfr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="p5d-0pbnv"/><path transform="matrix(.44 0 0 .44 6.72 6.72)" class="tlmd5o5jm"/><path transform="matrix(.44 0 0 .44 6.72 6.72)" class="tcyax-nfr"/></g>`,
		"fallback": "kubai-line:key-square",
	});
}

export default Component;
