import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vif2lgbry.css';
import '../../css/o/o-lrzi39s.css';
import '../../css/k/k-w3s_bag.css';
import '../../css/b/b1dd65a6t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="vif2lgbry"/><path class="o-lrzi39s"/><path class="k-w3s_bag"/><path class="b1dd65a6t"/></g>`,
		"fallback": "kubai-line:user-round-pen",
	});
}

export default Component;
