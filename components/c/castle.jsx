import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pgeydubka.css';
import '../../css/l/l4oluab7i.css';
import '../../css/f/f-kh2wbyu.css';
import '../../css/k/ks4myabjd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="pgeydubka"/><path class="l4oluab7i"/><path class="f-kh2wbyu"/><path class="ks4myabjd"/></g>`,
		"fallback": "kubai-line:castle",
	});
}

export default Component;
