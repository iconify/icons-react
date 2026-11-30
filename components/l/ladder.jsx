import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lpxoeuygj.css';
import '../../css/z/zz5erbclp.css';
import '../../css/i/ii-jn2boi.css';
import '../../css/y/ykns58esp.css';
import '../../css/h/hopl7rkvf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="lpxoeuygj"/><path class="zz5erbclp"/><path class="ii-jn2boi"/><path class="ykns58esp"/><path class="hopl7rkvf"/></g>`,
		"fallback": "kubai-line:ladder",
	});
}

export default Component;
