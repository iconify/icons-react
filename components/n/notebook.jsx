import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tho3qmv7w.css';
import '../../css/m/m1hjpnbmu.css';
import '../../css/k/k9cxcyg8n.css';
import '../../css/m/mt-yx9-9f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="tho3qmv7w"/><path class="m1hjpnbmu"/><path class="k9cxcyg8n"/><path class="mt-yx9-9f"/></g>`,
		"fallback": "kubai-line:notebook",
	});
}

export default Component;
