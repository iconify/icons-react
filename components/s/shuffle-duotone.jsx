import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/ecxovxbke.css';
import '../../css/p/p6f3egulv.css';
import '../../css/o/oo61oac9q.css';
import '../../css/j/jh_l7l4un.css';
import '../../css/z/zrby3bb5o.css';
import '../../css/l/l4piswewn.css';
import '../../css/n/nok4zacfl.css';
import '../../css/w/wbwp0cbuy.css';
import '../../css/h/h73e3acdh.css';
import '../../css/e/edjpqgbrj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ecxovxbke"/><path class="p6f3egulv"/><path class="oo61oac9q"/><path class="jh_l7l4un"/><path class="zrby3bb5o"/><path class="l4piswewn"/><path class="nok4zacfl"/><path class="wbwp0cbuy"/><path class="h73e3acdh"/><path class="edjpqgbrj"/></g>`,
		"fallback": "kineticons:shuffle-duotone",
	});
}

export default Component;
