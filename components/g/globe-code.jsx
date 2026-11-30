import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lzgdrut4a.css';
import '../../css/n/nkhnafjtg.css';
import '../../css/h/hq_gr9j1x.css';
import '../../css/w/weddopsmh.css';
import '../../css/w/whdq212lk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="lzgdrut4a"/><path class="nkhnafjtg"/><path class="hq_gr9j1x"/><path class="weddopsmh"/><path class="whdq212lk"/></g>`,
		"fallback": "kubai-line:globe-code",
	});
}

export default Component;
