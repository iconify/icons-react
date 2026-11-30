import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vxxpgeb_z.css';
import '../../css/s/sdlmug5mp.css';
import '../../css/z/zzeselbiu.css';
import '../../css/e/edazwvbpd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="vxxpgeb_z"/><path class="sdlmug5mp"/><path class="zzeselbiu"/><path class="edazwvbpd"/></g>`,
		"fallback": "kubai-line:gift",
	});
}

export default Component;
