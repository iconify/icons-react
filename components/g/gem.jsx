import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/avccksphx.css';
import '../../css/d/dy5_tabte.css';
import '../../css/t/t8w_aw4gi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="avccksphx"/><path class="dy5_tabte"/><path class="t8w_aw4gi"/></g>`,
		"fallback": "kubai-line:gem",
	});
}

export default Component;
