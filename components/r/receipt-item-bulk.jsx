import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g7sqrdbvk.css';
import '../../css/l/lfgv5wp5z.css';
import '../../css/f/fbg-r1u3n.css';
import '../../css/a/arey_j0mw.css';
import '../../css/j/jwmhkhbjj.css';
import '../../css/j/jqpq3fi0q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="g7sqrdbvk"/><path class="lfgv5wp5z"/><path class="fbg-r1u3n"/><path class="arey_j0mw"/><path class="jwmhkhbjj"/><path class="jqpq3fi0q"/></g>`,
		"fallback": "fmicon:receipt-item-bulk",
	});
}

export default Component;
