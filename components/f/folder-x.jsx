import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kr8mv16ds.css';
import '../../css/p/pv165b9hq.css';
import '../../css/h/ha031ds1t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="kr8mv16ds"/><path class="pv165b9hq"/><path class="ha031ds1t"/></g>`,
		"fallback": "kubai-line:folder-x",
	});
}

export default Component;
