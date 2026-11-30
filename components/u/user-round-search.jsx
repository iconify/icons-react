import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s_c441_7n.css';
import '../../css/o/o-lrzi39s.css';
import '../../css/i/i6cqlt19d.css';
import '../../css/k/kk-q2bcyr.css';
import '../../css/z/z44n2cbli.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="s_c441_7n"/><path class="o-lrzi39s"/><path class="i6cqlt19d"/><path class="kk-q2bcyr"/><path class="z44n2cbli"/></g>`,
		"fallback": "kubai-line:user-round-search",
	});
}

export default Component;
