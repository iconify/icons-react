import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nvg121b4e.css';
import '../../css/g/g1f7svpqo.css';
import '../../css/i/if1oo4pir.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="nvg121b4e"/><path class="g1f7svpqo"/><path class="if1oo4pir"/></g>`,
		"fallback": "kubai-line:file-diff",
	});
}

export default Component;
