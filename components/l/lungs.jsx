import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nhd5i2k3g.css';
import '../../css/x/xrzp8y51t.css';
import '../../css/z/z18evqbsk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="nhd5i2k3g"/><path class="xrzp8y51t"/><path class="z18evqbsk"/></g>`,
		"fallback": "kubai-line:lungs",
	});
}

export default Component;
