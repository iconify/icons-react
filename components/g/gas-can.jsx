import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/m2pqqwwke.css';
import '../../css/v/vcbn-dbkp.css';
import '../../css/m/mloc6rbxo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="m2pqqwwke"/><path class="vcbn-dbkp"/><path class="mloc6rbxo"/></g>`,
		"fallback": "kubai-line:gas-can",
	});
}

export default Component;
