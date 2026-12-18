import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pr52f_b5y.css';
import '../../css/l/ld2fsgp-v.css';
import '../../css/p/p-fiqmbng.css';
import '../../css/n/nvuudo75h.css';
import '../../css/f/f1-qxzs7t.css';
import '../../css/i/i4jez4c4w.css';
import '../../css/t/te1e1pbyq.css';
import '../../css/f/fmk4fq57m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="pr52f_b5y"><path class="ld2fsgp-v"/><path class="p-fiqmbng"/><path class="nvuudo75h"/><path class="f1-qxzs7t"/><path class="i4jez4c4w"/><path class="te1e1pbyq"/><path class="fmk4fq57m"/></g>`,
		"fallback": "biskit:calendar-ai",
	});
}

export default Component;
