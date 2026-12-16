import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/d/dxf2fulaf.css';
import '../../css/u/uifej3bpe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="dxf2fulaf wm-k"/><path class="uifej3bpe wm-a"/></g>`,
		"fallback": "withicons:fishing-rod-solid",
	});
}

export default Component;
