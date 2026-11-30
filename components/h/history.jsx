import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/agcsvqbeo.css';
import '../../css/v/vpt6twbaf.css';
import '../../css/i/i87dk9b2q.css';
import '../../css/s/suj779vxk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="agcsvqbeo"/><path class="vpt6twbaf"/><path class="i87dk9b2q"/><path class="suj779vxk"/></g>`,
		"fallback": "kubai-line:history",
	});
}

export default Component;
