import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sdeww7byz.css';
import '../../css/b/bjbvkokyp.css';
import '../../css/w/wb86v-_cb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="sdeww7byz"/><path class="bjbvkokyp"/><path class="wb86v-_cb"/></g>`,
		"fallback": "kubai-line:scan-search",
	});
}

export default Component;
