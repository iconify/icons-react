import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/k6aaedqcg.css';
import '../../css/z/zvwj1nbbq.css';
import '../../css/h/hg9-t28jk.css';
import '../../css/x/xrs6yfpgi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="k6aaedqcg"/><path class="zvwj1nbbq"/><path class="hg9-t28jk"/><path class="xrs6yfpgi"/></g>`,
		"fallback": "kubai-line:hash",
	});
}

export default Component;
