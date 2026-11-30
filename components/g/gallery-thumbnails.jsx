import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/q8ffr2b1g.css';
import '../../css/s/s5v8udb-x.css';
import '../../css/h/h8v_lrbkh.css';
import '../../css/l/l73g-ubqw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="q8ffr2b1g"/><path class="s5v8udb-x"/><path class="h8v_lrbkh"/><path class="l73g-ubqw"/></g>`,
		"fallback": "kubai-line:gallery-thumbnails",
	});
}

export default Component;
