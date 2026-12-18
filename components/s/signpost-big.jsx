import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/k9sn_ubik.css';
import '../../css/l/lq38ieahf.css';
import '../../css/l/l4zgbrbnb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="k9sn_ubik"/><path class="lq38ieahf"/><path class="l4zgbrbnb"/></g>`,
		"fallback": "kubai-line:signpost-big",
	});
}

export default Component;
