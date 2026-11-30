import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/q/q-mhogb-d.css';
import '../../css/f/fsiqy9b9x.css';
import '../../css/n/nyrltf_0s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="q-mhogb-d"/><path transform="matrix(.63 0 0 .63 4.44 4.44)" class="fsiqy9b9x"/><path transform="matrix(.63 0 0 .63 4.44 4.44)" class="nyrltf_0s"/></g>`,
		"fallback": "kubai-line:circle-yuan",
	});
}

export default Component;
