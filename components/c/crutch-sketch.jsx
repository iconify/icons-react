import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/c/c1hqe7bxo.css';
import '../../css/k/kvg1a644v.css';
import '../../css/o/oibw2mwlq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="c1hqe7bxo"/><path class="kvg1a644v wm-k"/><path class="oibw2mwlq wm-k"/></g>`,
		"fallback": "withicons:crutch-sketch",
	});
}

export default Component;
