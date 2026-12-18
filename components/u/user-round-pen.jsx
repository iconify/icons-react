import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sauvq3bva.css';
import '../../css/r/rzcskettu.css';
import '../../css/s/ssl-0n4uu.css';
import '../../css/b/b1dd65a6t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="sauvq3bva"/><path class="rzcskettu"/><path class="ssl-0n4uu"/><path class="b1dd65a6t"/></g>`,
		"fallback": "kubai-line:user-round-pen",
	});
}

export default Component;
