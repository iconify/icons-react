import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/i/i19j2q5wu.css';
import '../../css/o/oy3ypab2r.css';
import '../../css/h/hmgi65bke.css';
import '../../css/p/pv-sp4btb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="i19j2q5wu"/><path class="oy3ypab2r"/><path class="hmgi65bke"/><path class="pv-sp4btb"/></g>`,
		"fallback": "matita:mail-minus",
	});
}

export default Component;
