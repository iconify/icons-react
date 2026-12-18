import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s40xwybjy.css';
import '../../css/p/pv165b9hq.css';
import '../../css/l/lz-5ge2mf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="s40xwybjy"/><path class="pv165b9hq"/><path class="lz-5ge2mf"/></g>`,
		"fallback": "kubai-line:folder-search",
	});
}

export default Component;
