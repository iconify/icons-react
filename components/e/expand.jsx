import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kfdmhd64i.css';
import '../../css/d/dppl97b9w.css';
import '../../css/b/bna6l9bqv.css';
import '../../css/r/rmrb0ibeg.css';
import '../../css/e/egnem3-yy.css';
import '../../css/q/qnohebcpt.css';
import '../../css/h/hhryeubon.css';
import '../../css/o/oto4-9bsi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="kfdmhd64i"/><path class="dppl97b9w"/><path class="bna6l9bqv"/><path class="rmrb0ibeg"/><path class="egnem3-yy"/><path class="qnohebcpt"/><path class="hhryeubon"/><path class="oto4-9bsi"/></g>`,
		"fallback": "kineticons:expand",
	});
}

export default Component;
