import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jfy1jhafc.css';
import '../../css/l/lcgbj077i.css';
import '../../css/v/vnfzy8bzr.css';
import '../../css/e/e46gz7bst.css';
import '../../css/s/sj_jcqt7y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jfy1jhafc"/><path class="lcgbj077i"/><line x1="8" x2="11.5" y1="11.5" y2="11.5"/><rect class="vnfzy8bzr"/><path class="e46gz7bst"/><rect class="sj_jcqt7y"/></g>`,
		"fallback": "nodo:file-stamp",
	});
}

export default Component;
