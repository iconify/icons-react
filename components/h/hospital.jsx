import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/k/kqnn5rbbo.css';
import '../../css/g/g2p4fp69d.css';
import '../../css/w/w19kgxbte.css';
import '../../css/n/n4po-pbyt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="kqnn5rbbo"/><path class="g2p4fp69d"/><path class="w19kgxbte"/><path class="n4po-pbyt"/></g>`,
		"fallback": "matita:hospital",
	});
}

export default Component;
